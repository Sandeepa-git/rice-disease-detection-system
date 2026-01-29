from flask import Flask, request, jsonify
from flask_cors import CORS
from classifier import predict_disease
import os
from models import db, ScanLog


app = Flask(__name__)
CORS(app) # Enable CORS for all routes

# Configuration
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///rice_db.sqlite'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False


# Initialize extensions
db.init_app(app)

@app.route('/api/predict', methods=['POST'])
def predict():
    if 'image' not in request.files:
        return jsonify({'error': 'No image file provided'}), 400
    
    file = request.files['image']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400

    try:
        # Read file directly from memory
        image_bytes = file.read()
        result = predict_disease(image_bytes)
        
        if 'error' in result:
             return jsonify(result), 500

        # Log to Database
        try:
            # We are not saving the image file to disk in this simple version, 
            # just logging that a scan happened and the result.
            log = ScanLog(
                prediction=result.get('class', 'Unknown'), 
                confidence=result.get('confidence', 0.0)
            )
            db.session.add(log)
            db.session.commit()
        except Exception as db_e:
            print(f"Database logging failed: {db_e}")
            # Continue even if logging fails, return result to user

        return jsonify(result)
    except Exception as e:
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':
    app.run(debug=True, port=5000)
