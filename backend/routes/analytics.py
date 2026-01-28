from flask import Blueprint, request, jsonify
from models import db, DailySales, Order
from datetime import datetime, timedelta
from sqlalchemy import func, extract

analytics_bp = Blueprint('analytics', __name__, url_prefix='/api/analytics')

@analytics_bp.route('/daily', methods=['GET'])
def get_daily_analytics():
    """Get daily sales and analytics"""
    date_str = request.args.get('date')
    
    if date_str:
        target_date = datetime.strptime(date_str, '%Y-%m-%d').date()
    else:
        target_date = datetime.utcnow().date()
    
    sales = DailySales.query.filter_by(date=target_date).first()
    
    if not sales:
        return jsonify({
            'date': target_date.isoformat(),
            'total_sales': 0,
            'total_vat': 0,
            'orders_count': 0
        }), 200
    
    return jsonify(sales.to_dict()), 200

@analytics_bp.route('/weekly', methods=['GET'])
def get_weekly_analytics():
    """Get weekly sales analytics"""
    weeks_back = request.args.get('weeks_back', 1, type=int)
    
    start_date = datetime.utcnow().date() - timedelta(days=7 * weeks_back)
    end_date = datetime.utcnow().date()
    
    sales = DailySales.query.filter(
        DailySales.date >= start_date,
        DailySales.date <= end_date
    ).all()
    
    total_sales = sum(s.total_sales for s in sales)
    total_vat = sum(s.total_vat for s in sales)
    total_orders = sum(s.orders_count for s in sales)
    
    return jsonify({
        'start_date': start_date.isoformat(),
        'end_date': end_date.isoformat(),
        'total_sales': total_sales,
        'total_vat': total_vat,
        'total_orders': total_orders,
        'daily_data': [s.to_dict() for s in sales]
    }), 200

@analytics_bp.route('/monthly', methods=['GET'])
def get_monthly_analytics():
    """Get monthly sales analytics"""
    months_back = request.args.get('months_back', 1, type=int)
    
    now = datetime.utcnow()
    start_date = (now - timedelta(days=30 * months_back)).date()
    end_date = now.date()
    
    sales = DailySales.query.filter(
        DailySales.date >= start_date,
        DailySales.date <= end_date
    ).all()
    
    total_sales = sum(s.total_sales for s in sales)
    total_vat = sum(s.total_vat for s in sales)
    total_orders = sum(s.orders_count for s in sales)
    
    return jsonify({
        'start_date': start_date.isoformat(),
        'end_date': end_date.isoformat(),
        'total_sales': total_sales,
        'total_vat': total_vat,
        'total_orders': total_orders,
        'daily_data': [s.to_dict() for s in sales]
    }), 200

@analytics_bp.route('/vat', methods=['GET'])
def get_vat_analytics():
    """Get VAT summary from now or last month"""
    period = request.args.get('period', 'month')  # 'month', 'week', 'year'
    
    now = datetime.utcnow()
    
    if period == 'month':
        start_date = (now - timedelta(days=30)).date()
    elif period == 'week':
        start_date = (now - timedelta(days=7)).date()
    elif period == 'year':
        start_date = (now - timedelta(days=365)).date()
    else:
        start_date = (now - timedelta(days=30)).date()
    
    end_date = now.date()
    
    sales = DailySales.query.filter(
        DailySales.date >= start_date,
        DailySales.date <= end_date
    ).all()
    
    total_vat = sum(s.total_vat for s in sales)
    
    return jsonify({
        'period': period,
        'start_date': start_date.isoformat(),
        'end_date': end_date.isoformat(),
        'total_vat': total_vat,
        'daily_vat_data': [{'date': s.date.isoformat(), 'vat': s.total_vat} for s in sales]
    }), 200

@analytics_bp.route('/entrance', methods=['GET'])
def get_entrance_analytics():
    """Get entrance (sales) statistics"""
    period = request.args.get('period', 'day')  # 'day', 'week', 'month'
    
    now = datetime.utcnow()
    
    if period == 'day':
        start_date = now.date()
    elif period == 'week':
        start_date = (now - timedelta(days=7)).date()
    elif period == 'month':
        start_date = (now - timedelta(days=30)).date()
    else:
        start_date = now.date()
    
    end_date = now.date()
    
    sales = DailySales.query.filter(
        DailySales.date >= start_date,
        DailySales.date <= end_date
    ).all()
    
    total_sales = sum(s.total_sales for s in sales)
    avg_sales_per_day = total_sales / len(sales) if sales else 0
    
    return jsonify({
        'period': period,
        'start_date': start_date.isoformat(),
        'end_date': end_date.isoformat(),
        'total_sales': total_sales,
        'average_per_day': avg_sales_per_day,
        'total_orders': sum(s.orders_count for s in sales),
        'daily_data': [s.to_dict() for s in sales]
    }), 200
