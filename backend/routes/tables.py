from flask import Blueprint, request, jsonify
from models import db, Table

table_bp = Blueprint('tables', __name__, url_prefix='/api/tables')

@table_bp.route('', methods=['GET'])
def get_all_tables():
    """Get all tables"""
    tables = Table.query.all()
    return jsonify([t.to_dict() for t in tables]), 200

@table_bp.route('/<int:table_id>', methods=['GET'])
def get_table(table_id):
    """Get specific table"""
    table = Table.query.get(table_id)
    if not table:
        return jsonify({'error': 'Table not found'}), 404
    return jsonify(table.to_dict()), 200

@table_bp.route('', methods=['POST'])
def add_table():
    """Add new table"""
    data = request.get_json()
    
    if not data or not data.get('table_number'):
        return jsonify({'error': 'Table number is required'}), 400
    
    # Check if table already exists
    existing = Table.query.filter_by(table_number=data['table_number']).first()
    if existing:
        return jsonify({'error': 'Table number already exists'}), 400
    
    table = Table(
        table_number=data['table_number'],
        capacity=data.get('capacity', 4),
        status='available'
    )
    
    db.session.add(table)
    db.session.commit()
    
    return jsonify(table.to_dict()), 201

@table_bp.route('/<int:table_id>', methods=['PUT'])
def update_table(table_id):
    """Update table"""
    table = Table.query.get(table_id)
    if not table:
        return jsonify({'error': 'Table not found'}), 404
    
    data = request.get_json()
    table.capacity = data.get('capacity', table.capacity)
    table.status = data.get('status', table.status)
    
    db.session.commit()
    return jsonify(table.to_dict()), 200

@table_bp.route('/<int:table_id>', methods=['DELETE'])
def delete_table(table_id):
    """Delete table"""
    table = Table.query.get(table_id)
    if not table:
        return jsonify({'error': 'Table not found'}), 404
    
    db.session.delete(table)
    db.session.commit()
    
    return jsonify({'message': 'Table deleted successfully'}), 200
