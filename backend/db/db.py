import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/rtsp_overlay_db")

client = MongoClient(MONGO_URI)
db = client.rtsp_overlay_db
overlays_collection = db.overlays
