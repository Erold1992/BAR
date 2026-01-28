from flask import Blueprint, request, jsonify
from models import db, Order, OrderItem, Product, Table, DailySales
from datetime import datetime, timedelta
from sqlalchemy import func, extract

order_bp = Blueprint('orders', __name__, url_prefix='/api/orders')

@order_bp.route('', methods=['GET'])
def get_all_orders():
    """Get all orders"""
    status = request.args.get('status')
    table_id = request.args.get('table_id', type=int)
    
    query = Order.query
    if status:
        query = query.filter_by(status=status)
    if table_id:
        query = query.filter_by(table_id=table_id)
    
    orders = query.order_by(Order.created_at.desc()).all()
    return jsonify([o.to_dict() for o in orders]), 200

@order_bp.route('/<int:order_id>', methods=['GET'])
def get_order(order_id):
    """Get specific order"""
    order = Order.query.get(order_id)
    if not order:
        return jsonify({'error': 'Order not found'}), 404
    return jsonify(order.to_dict()), 200

@order_bp.route('', methods=['POST'])
def create_order():
    """Create new order"""
    data = request.get_json()
    
    if not data or not data.get('table_id'):
        return jsonify({'error': 'Table ID is required'}), 400
    
    table = Table.query.get(data['table_id'])
    if not table:
        return jsonify({'error': 'Table not found'}), 404
    
    order = Order(
        table_id=data['table_id'],
        staff_id=data.get('staff_id'),
        status='pending'
    )
    
    db.session.add(order)
    db.session.flush()
    
    total_amount = 0
    total_vat = 0
    
    # Add items to order
    for item_data in data.get('items', []):
        product = Product.query.get(item_data['product_id'])
        if not product:
            db.session.rollback()
            return jsonify({'error': f"Product {item_data['product_id']} not found"}), 404
        
        if product.stock < item_data.get('quantity', 1):
            db.session.rollback()
            return jsonify({'error': f"Insufficient stock for {product.name}"}), 400
        
        quantity = item_data.get('quantity', 1)
        vat_rate = product.vat_rate
        item_total = quantity * product.price
        item_vat = item_total * vat_rate
        
        order_item = OrderItem(
            order_id=order.id,
            product_id=product.id,
            quantity=quantity,
            unit_price=product.price,
            vat_rate=vat_rate
        )
        
        product.stock -= quantity
        total_amount += item_total
        total_vat += item_vat
        
        db.session.add(order_item)
    
    order.total_amount = total_amount
    order.vat_amount = total_vat
    table.status = 'occupied'
    
    db.session.commit()
    
    return jsonify(order.to_dict()), 201

@order_bp.route('/<int:order_id>/add-item', methods=['POST'])
def add_item_to_order(order_id):
    """Add item to existing order"""
    order = Order.query.get(order_id)
    if not order:
        return jsonify({'error': 'Order not found'}), 404
    
    data = request.get_json()
    product = Product.query.get(data['product_id'])
    
    if not product:
        return jsonify({'error': 'Product not found'}), 404
    
    if product.stock < data.get('quantity', 1):
        return jsonify({'error': 'Insufficient stock'}), 400
    
    quantity = data.get('quantity', 1)
    vat_rate = product.vat_rate
    item_total = quantity * product.price
    item_vat = item_total * vat_rate
    
    order_item = OrderItem(
        order_id=order_id,
        product_id=product.id,
        quantity=quantity,
        unit_price=product.price,
        vat_rate=vat_rate
    )
    
    product.stock -= quantity
    order.total_amount += item_total
    order.vat_amount += item_vat
    
    db.session.add(order_item)
    db.session.commit()
    
    return jsonify(order.to_dict()), 200

@order_bp.route('/<int:order_id>/status', methods=['PUT'])
def update_order_status(order_id):
    """Update order status"""
    order = Order.query.get(order_id)
    if not order:
        return jsonify({'error': 'Order not found'}), 404
    
    data = request.get_json()
    status = data.get('status')
    
    if status not in ['pending', 'completed', 'paid']:
        return jsonify({'error': 'Invalid status'}), 400
    
    order.status = status
    
    if status == 'paid':
        order.table.status = 'available'
        # Update daily sales
        today = datetime.utcnow().date()
        daily_sales = DailySales.query.filter_by(date=today).first()
        
        if not daily_sales:
            daily_sales = DailySales(
                date=today,
                total_sales=0.0,
                total_vat=0.0,
                orders_count=0
            )
            db.session.add(daily_sales)
        
        # Ensure values are not None before adding
        if daily_sales.total_sales is None:
            daily_sales.total_sales = 0.0
        if daily_sales.total_vat is None:
            daily_sales.total_vat = 0.0
        if daily_sales.orders_count is None:
            daily_sales.orders_count = 0
            
        daily_sales.total_sales += order.total_amount
        daily_sales.total_vat += order.vat_amount
        daily_sales.orders_count += 1
    
    db.session.commit()
    return jsonify(order.to_dict()), 200

@order_bp.route('/<int:order_id>', methods=['DELETE'])
def cancel_order(order_id):
    """Cancel order and restore stock"""
    order = Order.query.get(order_id)
    if not order:
        return jsonify({'error': 'Order not found'}), 404
    
    # Restore stock
    for item in order.items:
        item.product.stock += item.quantity
    
    order.table.status = 'available'
    db.session.delete(order)
    db.session.commit()
    
    return jsonify({'message': 'Order cancelled successfully'}), 200
