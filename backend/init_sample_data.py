"""
Sample data initialization script
Run this after starting the Flask server to populate sample data
"""

import requests
import json

BASE_URL = 'http://localhost:5000/api'

def create_sample_data():
    """Create sample data for testing"""
    
    print("🍺 BarPro - Sample Data Initialization")
    print("=" * 50)
    
    # Create Staff
    print("\n👥 Creating Staff Members...")
    staff_data = [
        {'name': 'John Smith', 'position': 'waiter', 'phone': '555-0101'},
        {'name': 'Sarah Johnson', 'position': 'bartender', 'phone': '555-0102'},
        {'name': 'Mike Davis', 'position': 'manager', 'phone': '555-0103'},
        {'name': 'Emma Wilson', 'position': 'waiter', 'phone': '555-0104'},
        {'name': 'Alex Brown', 'position': 'bartender', 'phone': '555-0105'},
    ]
    
    for staff in staff_data:
        try:
            response = requests.post(f'{BASE_URL}/staff', json=staff)
            if response.status_code == 201:
                print(f"✓ Created staff: {staff['name']}")
        except Exception as e:
            print(f"✗ Error creating staff: {e}")
    
    # Create Tables
    print("\n🪑 Creating Tables...")
    for i in range(1, 11):
        table_data = {
            'table_number': i,
            'capacity': 4 if i % 3 == 0 else 4 + (i % 3),
        }
        try:
            response = requests.post(f'{BASE_URL}/tables', json=table_data)
            if response.status_code == 201:
                print(f"✓ Created table: #{i}")
        except Exception as e:
            print(f"✗ Error creating table: {e}")
    
    # Create Products
    print("\n🍽️ Creating Products...")
    products_data = [
        # Drinks
        {'name': 'Beer - Draft', 'category': 'drink', 'price': 5.99, 'stock': 50, 'requires_furniture': False},
        {'name': 'Beer - Bottle', 'category': 'drink', 'price': 6.49, 'stock': 40, 'requires_furniture': False},
        {'name': 'Wine - Red', 'category': 'drink', 'price': 7.99, 'stock': 30, 'requires_furniture': False},
        {'name': 'Wine - White', 'category': 'drink', 'price': 7.99, 'stock': 30, 'requires_furniture': False},
        {'name': 'Cocktail - Margarita', 'category': 'drink', 'price': 9.99, 'stock': 20, 'requires_furniture': False},
        {'name': 'Cocktail - Mojito', 'category': 'drink', 'price': 9.99, 'stock': 20, 'requires_furniture': False},
        {'name': 'Soft Drink', 'category': 'drink', 'price': 2.99, 'stock': 60, 'requires_furniture': False},
        {'name': 'Water', 'category': 'drink', 'price': 1.99, 'stock': 100, 'requires_furniture': False},
        
        # Food
        {'name': 'Burger', 'category': 'food', 'price': 12.99, 'stock': 25, 'requires_furniture': True},
        {'name': 'Steak', 'category': 'food', 'price': 22.99, 'stock': 15, 'requires_furniture': True},
        {'name': 'Fish & Chips', 'category': 'food', 'price': 14.99, 'stock': 20, 'requires_furniture': True},
        {'name': 'Pasta', 'category': 'food', 'price': 13.99, 'stock': 18, 'requires_furniture': True},
        {'name': 'Salad', 'category': 'food', 'price': 9.99, 'stock': 22, 'requires_furniture': True},
        
        # Appetizers
        {'name': 'Wings', 'category': 'appetizer', 'price': 7.99, 'stock': 30, 'requires_furniture': False},
        {'name': 'Nachos', 'category': 'appetizer', 'price': 8.99, 'stock': 25, 'requires_furniture': False},
        {'name': 'Calamari', 'category': 'appetizer', 'price': 9.99, 'stock': 20, 'requires_furniture': False},
        {'name': 'Cheese Platter', 'category': 'appetizer', 'price': 10.99, 'stock': 15, 'requires_furniture': False},
    ]
    
    for product in products_data:
        try:
            response = requests.post(f'{BASE_URL}/products', json=product)
            if response.status_code == 201:
                print(f"✓ Created product: {product['name']}")
        except Exception as e:
            print(f"✗ Error creating product: {e}")
    
    print("\n" + "=" * 50)
    print("✅ Sample data initialization complete!")
    print("\nYou can now:")
    print("1. View tables and staff on the dashboard")
    print("2. Create orders with the available products")
    print("3. Check analytics for sales tracking")
    print("4. Monitor VAT collection")

if __name__ == '__main__':
    try:
        print("Waiting for backend to be ready...")
        import time
        time.sleep(2)
        create_sample_data()
    except Exception as e:
        print(f"\n❌ Error: {e}")
        print("Make sure the Flask backend is running on http://localhost:5000")
