import os
import sys

print("Checking environment...")
try:
    import flask
    import flask_cors
    import tensorflow
    import PIL
    print("Dependencies found.")
except ImportError as e:
    print(f"Missing dependency: {e}")

sys.path.append(os.path.dirname(os.path.abspath(__file__)))

try:
    from classifier import load_inference_model
    print("Attempting to load model...")
    model = load_inference_model()
    if model:
        print("Model loaded successfully!")
    else:
        print("Model returned None.")
except Exception as e:
    print(f"Error loading model: {e}")
