import os
import numpy as np
import tensorflow as tf
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
from PIL import Image
import io
import ast

MODEL_PATH = os.path.join(os.path.dirname(__file__), 'models/rice_disease_model.h5')
CLASS_INDICES_PATH = os.path.join(os.path.dirname(__file__), 'models/class_indices.txt')

_model = None
_class_names = None

def load_inference_model():
    global _model, _class_names
    if _model is None:
        if os.path.exists(MODEL_PATH):
            _model = load_model(MODEL_PATH)
            print("Model loaded successfully.")
        else:
            print("Model file not found. Ensure you have trained the model.")
            return None
            
    if _class_names is None:
        if os.path.exists(CLASS_INDICES_PATH):
             with open(CLASS_INDICES_PATH, 'r') as f:
                indices_dict = ast.literal_eval(f.read())
                # Invert dictionary to map index to class name
                _class_names = {v: k for k, v in indices_dict.items()}
        else:
             print("Class indices file not found.")
             # Fallback if map missing, though this is risky
             _class_names = {} 

    return _model

def predict_disease(image_input):
    """
    Predicts the disease from an image path or bytes.
    Args:
        image_input: File path (str) or Image bytes
    Returns:
        dict: {'class': str, 'confidence': float}
    """
    model = load_inference_model()
    if model is None:
        return {'error': 'Model not loaded'}

    # Process image
    img = None
    if isinstance(image_input, (bytes, bytearray)):
        img = Image.open(io.BytesIO(image_input))
    elif hasattr(image_input, 'read'): # File-like object
        img = Image.open(image_input)
    else: # Path
        img = image.load_img(image_input)

    if img.mode != "RGB":
        img = img.convert("RGB")

    img = img.resize((224, 224))
    img_array = image.img_to_array(img)
    img_array = np.expand_dims(img_array, axis=0)
    # img_array /= 255.0  # Removed manual normalization, using preprocess_input
    
    from tensorflow.keras.applications.efficientnet import preprocess_input
    img_array = preprocess_input(img_array)

    predictions = model.predict(img_array)[0] # Get first batch result
    
    # Get indices of top 3 predictions
    top_3_indices = predictions.argsort()[-3:][::-1]
    
    top_prediction_index = top_3_indices[0]
    class_name = _class_names.get(top_prediction_index, "Unknown")
    confidence = float(predictions[top_prediction_index])
    
    suggestions = []
    for idx in top_3_indices[1:]: # Skip the first one as it is the main result
        suggestions.append({
            'class': _class_names.get(idx, "Unknown"),
            'confidence': float(predictions[idx])
        })

    CONFIDENCE_THRESHOLD = 0.60
    
    if confidence < CONFIDENCE_THRESHOLD:
        return {
            'class': 'Invalid Image',
            'confidence': confidence,
            'message': 'This does not appear to be a rice leaf image. Please upload a valid image.',
            'suggestions': []
        }

    return {
        'class': class_name,
        'confidence': confidence,
        'suggestions': suggestions
    }

if __name__ == "__main__":
    # Test block
    print("This module provides predict_disease function.")
