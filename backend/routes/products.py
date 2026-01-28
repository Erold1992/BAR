from flask import Blueprint, request, jsonify
from models import db, Product

product_bp = Blueprint('products', __name__, url_prefix='/api/products')

@product_bp.route('', methods=['GET'])
def get_all_products():
    """Get all products"""
    category = request.args.get('category')
    query = Product.query
    
    if category:
        query = query.filter_by(category=category)
    
    products = query.all()
    return jsonify([p.to_dict() for p in products]), 200

@product_bp.route('/<int:product_id>', methods=['GET'])
def get_product(product_id):
    """Get specific product"""
    product = Product.query.get(product_id)
    if not product:
        return jsonify({'error': 'Product not found'}), 404
    return jsonify(product.to_dict()), 200

@product_bp.route('', methods=['POST'])
def add_product():
    """Add new product"""
    data = request.get_json()
    
    if not data or not data.get('name') or not data.get('category') or data.get('price') is None:
        return jsonify({'error': 'Name, category, and price are required'}), 400
    
    product = Product(
        name=data['name'],
        category=data['category'],
        price=data['price'],
        stock=data.get('stock', 0),
        vat_rate=data.get('vat_rate', 0.20),
        requires_furniture=data.get('requires_furniture', False)
    )
    
    db.session.add(product)
    db.session.commit()
    
    return jsonify(product.to_dict()), 201

@product_bp.route('/<int:product_id>', methods=['PUT'])
def update_product(product_id):
    """Update product"""
    product = Product.query.get(product_id)
    if not product:
        return jsonify({'error': 'Product not found'}), 404
    
    data = request.get_json()
    product.name = data.get('name', product.name)
    product.category = data.get('category', product.category)
    product.price = data.get('price', product.price)
    product.stock = data.get('stock', product.stock)
    product.vat_rate = data.get('vat_rate', product.vat_rate)
    product.requires_furniture = data.get('requires_furniture', product.requires_furniture)
    
    db.session.commit()
    return jsonify(product.to_dict()), 200

@product_bp.route('/<int:product_id>/stock', methods=['PUT'])
def update_stock(product_id):
    """Update product stock"""
    product = Product.query.get(product_id)
    if not product:
        return jsonify({'error': 'Product not found'}), 404
    
    data = request.get_json()
    action = data.get('action')  # 'add' or 'subtract'
    quantity = data.get('quantity', 0)
    
    if action == 'add':
        product.stock += quantity
    elif action == 'subtract':
        if product.stock < quantity:
            return jsonify({'error': 'Insufficient stock'}), 400
        product.stock -= quantity
    
    db.session.commit()
    return jsonify(product.to_dict()), 200

@product_bp.route('/<int:product_id>', methods=['DELETE'])
def delete_product(product_id):
    """Delete product"""
    product = Product.query.get(product_id)
    if not product:
        return jsonify({'error': 'Product not found'}), 404
    
    db.session.delete(product)
    db.session.commit()
    
    return jsonify({'message': 'Product deleted successfully'}), 200

@product_bp.route('/low-stock/check', methods=['GET'])
def check_low_stock():
    """Check products with low stock"""
    threshold = request.args.get('threshold', 5, type=int)
    products = Product.query.filter(Product.stock <= threshold).all()
    return jsonify([p.to_dict() for p in products]), 200
