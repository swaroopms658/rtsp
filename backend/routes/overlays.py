from flask import Blueprint, request, jsonify
from db.db import overlays_collection
from bson.objectid import ObjectId

overlays_bp = Blueprint('overlays', __name__)

def serialize_overlay(overlay):
    return {
        "id": str(overlay["_id"]),
        "type": overlay.get("type", "text"),
        "content": overlay.get("content", ""),
        "position": overlay.get("position", {"x": 0, "y": 0}),
        "size": overlay.get("size", {"width": 100, "height": 50}),
        "style": overlay.get("style", {})
    }

@overlays_bp.route('/overlays', methods=['GET'])
def get_overlays():
    overlays = list(overlays_collection.find())
    return jsonify([serialize_overlay(o) for o in overlays])

@overlays_bp.route('/overlays', methods=['POST'])
def create_overlay():
    data = request.json
    # Basic validation could go here
    result = overlays_collection.insert_one(data)
    return jsonify({"id": str(result.inserted_id), "message": "Overlay created"}), 201

@overlays_bp.route('/overlays/<id>', methods=['PUT'])
def update_overlay(id):
    data = request.json
    try:
        # Prevent updating _id
        if '_id' in data:
            del data['_id']
            
        result = overlays_collection.update_one(
            {"_id": ObjectId(id)},
            {"$set": data}
        )
        if result.matched_count == 0:
            return jsonify({"error": "Overlay not found"}), 404
        return jsonify({"message": "Overlay updated"})
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@overlays_bp.route('/overlays/<id>', methods=['DELETE'])
def delete_overlay(id):
    try:
        result = overlays_collection.delete_one({"_id": ObjectId(id)})
        if result.deleted_count == 0:
            return jsonify({"error": "Overlay not found"}), 404
        return jsonify({"message": "Overlay deleted"})
    except Exception as e:
        return jsonify({"error": str(e)}), 400
