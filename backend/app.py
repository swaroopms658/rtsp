from flask import Flask
from flask_cors import CORS
from routes.video import video_bp
from routes.overlays import overlays_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(video_bp)
app.register_blueprint(overlays_bp)

@app.route('/')
def hello():
    return "RTSP Overlay Backend Running"

if __name__ == '__main__':
    app.run(debug=True, port=5001)
