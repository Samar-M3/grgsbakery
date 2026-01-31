import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), '..', 'backend'))

from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
import asyncio
from pathlib import Path

ROOT_DIR = Path(__file__).parent.parent / 'backend'
load_dotenv(ROOT_DIR / '.env')

async def seed_database():
    mongo_url = os.environ['MONGO_URL']
    db_name = os.environ['DB_NAME']
    
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    await db.menu_items.delete_many({})
    await db.testimonials.delete_many({})
    
    menu_items = [
        {
            "id": "cake-1",
            "name": "Chocolate Truffle Cake",
            "category": "Cakes",
            "description": "Rich chocolate cake layered with smooth truffle ganache",
            "price": 1200,
            "image_url": "https://images.unsplash.com/photo-1624802674607-93bedb6cb1aa?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwY2hvY29sYXRlJTIwY2FrZSUyMHNsaWNlJTIwZWxlZ2FudCUyMHBsYXRlZHxlbnwwfHx8fDE3Njk4Njc2ODZ8MA&ixlib=rb-4.1.0&q=85",
            "is_featured": True,
            "is_bestseller": True,
            "created_at": "2025-01-30T10:00:00Z"
        },
        {
            "id": "cake-2",
            "name": "Red Velvet Dream",
            "category": "Cakes",
            "description": "Classic red velvet with cream cheese frosting",
            "price": 1500,
            "image_url": "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=800&q=80",
            "is_featured": True,
            "is_bestseller": True,
            "created_at": "2025-01-30T10:00:00Z"
        },
        {
            "id": "cake-3",
            "name": "Black Forest Delight",
            "category": "Cakes",
            "description": "Moist chocolate cake with cherries and whipped cream",
            "price": 1300,
            "image_url": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80",
            "is_featured": False,
            "is_bestseller": True,
            "created_at": "2025-01-30T10:00:00Z"
        },
        {
            "id": "cake-4",
            "name": "Vanilla Bean Cake",
            "category": "Cakes",
            "description": "Light and fluffy vanilla cake with buttercream",
            "price": 1000,
            "image_url": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80",
            "is_featured": True,
            "is_bestseller": False,
            "created_at": "2025-01-30T10:00:00Z"
        },
        {
            "id": "pastry-1",
            "name": "Chocolate Croissant",
            "category": "Pastries",
            "description": "Flaky buttery croissant filled with dark chocolate",
            "price": 150,
            "image_url": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=80",
            "is_featured": True,
            "is_bestseller": False,
            "created_at": "2025-01-30T10:00:00Z"
        },
        {
            "id": "pastry-2",
            "name": "Fruit Danish",
            "category": "Pastries",
            "description": "Sweet pastry topped with seasonal fresh fruits",
            "price": 120,
            "image_url": "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80",
            "is_featured": False,
            "is_bestseller": False,
            "created_at": "2025-01-30T10:00:00Z"
        },
        {
            "id": "cupcake-1",
            "name": "Vanilla Cupcakes",
            "category": "Cupcakes",
            "description": "Classic vanilla cupcakes with colorful frosting",
            "price": 80,
            "image_url": "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=800&q=80",
            "is_featured": False,
            "is_bestseller": True,
            "created_at": "2025-01-30T10:00:00Z"
        },
        {
            "id": "cupcake-2",
            "name": "Red Velvet Cupcakes",
            "category": "Cupcakes",
            "description": "Mini red velvet cupcakes with cream cheese topping",
            "price": 100,
            "image_url": "https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=800&q=80",
            "is_featured": False,
            "is_bestseller": False,
            "created_at": "2025-01-30T10:00:00Z"
        },
        {
            "id": "bread-1",
            "name": "Sourdough Bread",
            "category": "Breads",
            "description": "Artisan sourdough with crispy crust",
            "price": 200,
            "image_url": "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=800&q=80",
            "is_featured": False,
            "is_bestseller": False,
            "created_at": "2025-01-30T10:00:00Z"
        },
        {
            "id": "bread-2",
            "name": "Whole Wheat Loaf",
            "category": "Breads",
            "description": "Healthy whole wheat bread baked fresh daily",
            "price": 150,
            "image_url": "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80",
            "is_featured": False,
            "is_bestseller": False,
            "created_at": "2025-01-30T10:00:00Z"
        },
        {
            "id": "special-1",
            "name": "Wedding Cake - 3 Tier",
            "category": "Special Orders",
            "description": "Elegant 3-tier wedding cake, fully customizable",
            "price": 8000,
            "image_url": "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=800&q=80",
            "is_featured": True,
            "is_bestseller": False,
            "created_at": "2025-01-30T10:00:00Z"
        },
        {
            "id": "special-2",
            "name": "Custom Birthday Cake",
            "category": "Special Orders",
            "description": "Personalized birthday cake with custom design",
            "price": 2500,
            "image_url": "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=800&q=80",
            "is_featured": False,
            "is_bestseller": True,
            "created_at": "2025-01-30T10:00:00Z"
        }
    ]
    
    testimonials = [
        {
            "id": "test-1",
            "name": "Priya Sharma",
            "rating": 5,
            "comment": "Absolutely amazing cakes! Ordered a custom birthday cake for my daughter and it exceeded all expectations. The taste was divine and the design was exactly what we wanted.",
            "created_at": "2025-01-28T10:00:00Z"
        },
        {
            "id": "test-2",
            "name": "Rajesh Thapa",
            "rating": 5,
            "comment": "Best bakery in Kathmandu! Their chocolate truffle cake is to die for. Fresh ingredients, perfect sweetness, and beautiful presentation. Highly recommend!",
            "created_at": "2025-01-26T10:00:00Z"
        },
        {
            "id": "test-3",
            "name": "Anita Gurung",
            "rating": 5,
            "comment": "I've been ordering from GRGS Bakery for years. Their consistency in quality and service is remarkable. The red velvet cake is my absolute favorite!",
            "created_at": "2025-01-25T10:00:00Z"
        },
        {
            "id": "test-4",
            "name": "Suresh Maharjan",
            "rating": 4,
            "comment": "Great cakes and pastries! Perfect for special occasions. The staff is friendly and they deliver on time. Will definitely order again.",
            "created_at": "2025-01-24T10:00:00Z"
        },
        {
            "id": "test-5",
            "name": "Nisha Adhikari",
            "rating": 5,
            "comment": "Ordered a wedding cake from GRGS Bakery and it was the highlight of our reception! Beautiful, delicious, and worth every rupee. Thank you!",
            "created_at": "2025-01-22T10:00:00Z"
        }
    ]
    
    await db.menu_items.insert_many(menu_items)
    await db.testimonials.insert_many(testimonials)
    
    print(f"✅ Successfully seeded {len(menu_items)} menu items")
    print(f"✅ Successfully seeded {len(testimonials)} testimonials")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(seed_database())
