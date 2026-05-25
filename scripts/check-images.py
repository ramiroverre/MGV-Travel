import urllib.request
import ssl

urls = [
    ("hero", "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80"),
    ("paris", "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80"),
    ("punta", "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80"),
    ("tokyo", "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80"),
    ("patagonia", "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=600&q=80"),
    ("nyc", "https://images.unsplash.com/photo-1496442226666-8d0d0e62e903?w=600&q=80"),
    ("dubai", "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80"),
    ("gallery-plane", "https://images.unsplash.com/photo-1436491865339-9a109ced9641?w=400&q=80"),
    ("gallery-beach", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80"),
    ("gallery-mountains", "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&q=80"),
    ("gallery-lake", "https://images.unsplash.com/photo-1476514525535-07fa3bc4fb15?w=400&q=80"),
    ("gallery-sunset", "https://images.unsplash.com/photo-1475924156734-496f6ebe6e6b?w=600&q=80"),
    ("gallery-london", "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&q=80"),
    ("gallery-alps", "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80"),
    ("gallery-resort", "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80"),
    ("review1", "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80"),
    ("review2", "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80"),
    ("review3", "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80"),
    ("review4", "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80"),
    ("about", "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80"),
]

ctx = ssl.create_default_context()
for name, url in urls:
    req = urllib.request.Request(url, method="HEAD", headers={"User-Agent": "Mozilla/5.0"})
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=20) as r:
            print(f"{name}: {r.status} {r.getheader('Content-Type')}")
    except Exception as e:
        print(f"{name}: FAIL - {e}")
