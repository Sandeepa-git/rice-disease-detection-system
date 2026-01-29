from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()



class ScanLog(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    image_path = db.Column(db.String(200), nullable=True) # Path to stored image if we decide to save it
    prediction = db.Column(db.String(100), nullable=False)
    confidence = db.Column(db.Float, nullable=False)

    def __repr__(self):
        return f'<ScanLog {self.id} - {self.prediction}>'
