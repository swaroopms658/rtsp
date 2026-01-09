import requests

url = "https://download.blender.org/peach/bigbuckbunny_movies/BigBuckBunny_320x180.mp4"
output_path = "sample_video.mp4"

print(f"Downloading {url}...")
try:
    r = requests.get(url, stream=True)
    r.raise_for_status()
    with open(output_path, 'wb') as f:
        for chunk in r.iter_content(chunk_size=8192):
            f.write(chunk)
    print(f"Downloaded to {output_path}")
except Exception as e:
    print(f"Failed to download: {e}")
