from flask import Blueprint, Response, request, stream_with_context, send_file
import cv2
import time
import os

video_bp = Blueprint('video', __name__)

@video_bp.route('/video_file')
def video_file():
    # Serve the local sample video file directly
    # This allows the browser to play it with Audio
    file_path = os.path.join(os.getcwd(), 'sample_video.mp4')
    if not os.path.exists(file_path):
        return "Sample video not found", 404
    return send_file(file_path, mimetype='video/mp4')

def generate_frames(rtsp_url):
    # Try to open the RTSP stream
    cap = cv2.VideoCapture(rtsp_url)
    
    # Simple retry mechanism or fallback
    if not cap.isOpened():
        print(f"Error: Could not open video source {rtsp_url}")
        # Create a blank image or error image? 
        # For now just yield nothing or return
        return

    while True:
        success, frame = cap.read()
        if not success:
            # If stream ends or fails, try to reconnect or break
            # For a live stream, we might want to wait and retry
            print("Failed to read frame")
            time.sleep(1)
            # Reconnection logic could go here
            cap.release()
            cap = cv2.VideoCapture(rtsp_url)
            continue
        
        # Encode frame as JPEG
        ret, buffer = cv2.imencode('.jpg', frame)
        frame = buffer.tobytes()
        
        # Yield the frame in MJPEG format
        yield (b'--frame\r\n'
               b'Content-Type: image/jpeg\r\n\r\n' + frame + b'\r\n')

@video_bp.route('/video_feed')
def video_feed():
    rtsp_url = request.args.get('url')
    if not rtsp_url:
        return "Missing 'url' parameter", 400
    
    # Simulation Mode
    if rtsp_url == 'simulate':
        # Ensure sample video exists, or use a default
        source = 'sample_video.mp4'
    else:
        source = rtsp_url
    
    return Response(stream_with_context(generate_frames(source)),
                    mimetype='multipart/x-mixed-replace; boundary=frame')
