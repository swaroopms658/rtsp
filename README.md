# RTSP Livestream Overlay Application

A simple web application to play RTSP livestreams and manage custom overlays (Text/Image) in real-time.



https://github.com/user-attachments/assets/09ead57f-19cf-4808-961b-a8dbd56b2342





## Features
- **RTSP Playback**: Stream video from any RTSP source (converted to MJPEG for browser compatibility).
- **Custom Overlays**: Add Text or Image overlays.
- **Interactive UI**: Drag and resize overlays directly on the video player.
- **Persistence**: Overlays are saved to MongoDB and persist across page loads.
- **Management**: Update text/styles or delete overlays via the Properties panel.

## Tech Stack
- **Frontend**: React, Vite, TailwindCSS, React-RND
- **Backend**: Python (Flask), OpenCV (for RTSP capture), PyMongo
- **Database**: MongoDB

## Setup Instructions

### Prerequisites
- Node.js & npm
- Python 3.10+
- MongoDB (running locally on port 27017)

### 1. Database
Ensure MongoDB is running:
```bash
mongod --dbpath ./data/db
```

### 2. Backend
Navigate to the `backend` directory:
```bash
cd backend
python -m venv venv
# Windows
.\venv\Scripts\activate
# Linux/Mac
source venv/bin/activate
pip install -r requirements.txt
python app.py
```
The backend runs on `http://localhost:5001`.

### 3. Frontend
Navigate to the `frontend` directory:
```bash
cd frontend
npm install
npm run dev
```
The frontend runs on `http://localhost:5173`.

## Usage
1. Open the frontend URL.
2. **For Demo/Testing**: Enter `simulate` in the URL box and click **Load Stream**. This plays a local sample video (Big Buck Bunny) to verify functionality without an RTSP camera.
3. **For Real RTSP**: Enter a valid RTSP URL (e.g., `rtsp://192.168.1.x:554/...`).
4. Click **Play**.
5. Use the buttons below the video to **Add Text** or **Add Image**.
6. **Drag** to move, **Grab corners** to resize.
7. **Click** an overlay to edit its properties (Text content, Color, Font Size) in the right-hand panel.

## API Documentation
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/video_feed?url=...` | Streams MJPEG video from RTSP source |
| GET | `/overlays` | List all overlays |
| POST | `/overlays` | Create a new overlay |
| PUT | `/overlays/<id>` | Update overlay attributes |
| DELETE | `/overlays/<id>` | Delete an overlay |
