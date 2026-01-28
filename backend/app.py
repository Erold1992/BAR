from flask import Flask, request
from flask_cors import CORS
from models import db
from routes.staff import staff_bp
from routes.tables import table_bp
from routes.products import product_bp
from routes.orders import order_bp
from routes.analytics import analytics_bp

def create_app():
    app = Flask(__name__)
    
    # Configuration
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///bar_management.db'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    
    # Initialize extensions
    db.init_app(app)
    
    # Global CORS configuration - Allow ALL origins with all methods
    CORS(app, 
         origins="*",
         allow_headers=["Content-Type", "Authorization"],
         methods=["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
         supports_credentials=False,
         max_age=3600)
    
    # Register blueprints
    app.register_blueprint(staff_bp)
    app.register_blueprint(table_bp)
    app.register_blueprint(product_bp)
    app.register_blueprint(order_bp)
    app.register_blueprint(analytics_bp)
    
    # Create tables
    with app.app_context():
        db.create_all()
    
    @app.after_request
    def after_request(response):
        """Ensure CORS headers are always present"""
        response.headers.add('Access-Control-Allow-Origin', '*')
        response.headers.add('Access-Control-Allow-Headers', 'Content-Type,Authorization')
        response.headers.add('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS,PATCH')
        response.headers.add('Access-Control-Max-Age', '3600')
        return response
    
    @app.route('/health', methods=['GET'])
    def health():
        return {'status': 'ok'}, 200
    
    return app

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, host='0.0.0.0', port=5000)
