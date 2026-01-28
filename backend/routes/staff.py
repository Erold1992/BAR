from flask import Blueprint, request, jsonify
from models import db, Staff
from datetime import datetime

staff_bp = Blueprint('staff', __name__, url_prefix='/api/staff')

@staff_bp.route('', methods=['GET'])
def get_all_staff():
    """Get all staff members"""
    staff = Staff.query.all()
    return jsonify([s.to_dict() for s in staff]), 200

@staff_bp.route('/<int:staff_id>', methods=['GET'])
def get_staff(staff_id):
    """Get specific staff member"""
    staff = Staff.query.get(staff_id)
    if not staff:
        return jsonify({'error': 'Staff not found'}), 404
    return jsonify(staff.to_dict()), 200

@staff_bp.route('', methods=['POST'])
def add_staff():
    """Add new staff member"""
    data = request.get_json()
    
    if not data or not data.get('name') or not data.get('position'):
        return jsonify({'error': 'Name and position are required'}), 400
    
    staff = Staff(
        name=data['name'],
        position=data['position'],
        phone=data.get('phone', '')
    )
    
    db.session.add(staff)
    db.session.commit()
    
    return jsonify(staff.to_dict()), 201

@staff_bp.route('/<int:staff_id>', methods=['PUT'])
def update_staff(staff_id):
    """Update staff member"""
    staff = Staff.query.get(staff_id)
    if not staff:
        return jsonify({'error': 'Staff not found'}), 404
    
    data = request.get_json()
    staff.name = data.get('name', staff.name)
    staff.position = data.get('position', staff.position)
    staff.phone = data.get('phone', staff.phone)
    
    db.session.commit()
    return jsonify(staff.to_dict()), 200

@staff_bp.route('/<int:staff_id>', methods=['DELETE'])
def delete_staff(staff_id):
    """Delete staff member"""
    staff = Staff.query.get(staff_id)
    if not staff:
        return jsonify({'error': 'Staff not found'}), 404
    
    db.session.delete(staff)
    db.session.commit()
    
    return jsonify({'message': 'Staff deleted successfully'}), 200
