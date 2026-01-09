import cv2
import time

# Alternative URL (IP based)
url = "rtsp://184.72.239.149/vod/mp4:BigBuckBunny_115k.mov"
print(f"Testing connection to: {url}")

cap = cv2.VideoCapture(url)
if not cap.isOpened():
    print("FAILED: Could not open video source.")
else:
    print("SUCCESS: Video source opened.")
    ret, frame = cap.read()
    if ret:
        print("SUCCESS: Read a frame.")
        print(f"Frame shape: {frame.shape}")
    else:
        print("FAILED: Opened source but could not read frame.")
    cap.release()
