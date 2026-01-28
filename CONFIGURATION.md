# 📚 BarPro Configuration Guide

## Frontend Configuration

### Tailwind CSS Customization

Edit `frontend/tailwind.config.js`:

```javascript
theme: {
    extend: {
      colors: {
        primary: '#1f2937',      // Main brand color
        secondary: '#6366f1',    // Secondary color
        accent: '#f59e0b',       // Accent color
        success: '#10b981',      // Success color
        danger: '#ef4444',       // Error color
        warning: '#f59e0b',      // Warning color
      },
    },
  }
```

### API Configuration

Edit `frontend/src/api/client.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';  // Change this for production
```

### Component Styling

All buttons and cards use utility classes defined in `src/index.css`:
- `.btn-primary` - Blue primary button
- `.btn-secondary` - Gray secondary button
- `.btn-danger` - Red danger button
- `.btn-success` - Green success button
- `.card` - White card container
- `.badge` - Status badge

## Backend Configuration

### Flask Configuration

Edit `backend/app.py`:

```python
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///bar_management.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# For production with PostgreSQL:
# app.config['SQLALCHEMY_DATABASE_URI'] = 'postgresql://user:password@localhost/bardb'
```

### CORS Settings

The app currently allows requests from any origin. For production, update:

```python
CORS(app, origins=['http://yourdomain.com'])
```

### Environment Variables

Create a `.env` file in the backend directory:

```
FLASK_ENV=development
FLASK_DEBUG=True
FLASK_PORT=5000
DATABASE_URL=sqlite:///bar_management.db
VAT_RATE=0.20
LOW_STOCK_THRESHOLD=5
```

## Database Configuration

### SQLite (Default - Development)
- File-based database: `bar_management.db`
- Perfect for single-user/small deployments
- No external dependencies

### PostgreSQL (Production)

1. Install PostgreSQL
2. Create a database:
```bash
createdb bardb
```

3. Update connection string in `app.py`:
```python
app.config['SQLALCHEMY_DATABASE_URI'] = 'postgresql://user:password@localhost:5432/bardb'
```

4. Install psycopg2:
```bash
pip install psycopg2
```

## Features Configuration

### VAT Settings

In `backend/models.py`, the VAT rate is set to 20%:

```python
vat_rate = db.Column(db.Float, default=0.20)  # Change 0.20 to your rate
```

To change globally:
1. Update default in `models.py`
2. Update in `routes/orders.py` when calculating

### Low Stock Threshold

In `backend/routes/products.py`:

```python
@product_bp.route('/low-stock/check', methods=['GET'])
def check_low_stock():
    threshold = request.args.get('threshold', 5, type=int)  # Change 5 to your threshold
    # ...
```

## Deployment Configuration

### Frontend (Vercel)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
cd frontend
vercel
```

3. Configure environment variables in Vercel dashboard:
```
VITE_API_BASE_URL=https://your-backend.herokuapp.com/api
```

### Backend (Heroku)

1. Create `Procfile` in backend:
```
web: gunicorn app:app
```

2. Install gunicorn:
```bash
pip install gunicorn
pip freeze > requirements.txt
```

3. Deploy:
```bash
heroku create your-app-name
git push heroku main
```

4. Set environment variables:
```bash
heroku config:set FLASK_ENV=production
heroku config:set DATABASE_URL=postgresql://...
```

## Performance Optimization

### Frontend

1. **Code Splitting**: Already implemented with React components
2. **Image Optimization**: Add Next.js or similar
3. **Bundle Size**: Monitor with `npm run build`

### Backend

1. **Database Indexing**: Add indexes to frequently queried columns
2. **Caching**: Implement Redis for sessions
3. **Query Optimization**: Use pagination for large datasets

## Security Configuration

### CORS Settings
Update for production:
```python
CORS(app, origins=['https://yourdomain.com'], 
     allow_headers=['Content-Type'],
     methods=['GET', 'POST', 'PUT', 'DELETE'])
```

### HTTPS Enforcement
Add to `app.py`:
```python
if not app.debug:
    app.config['PREFERRED_URL_SCHEME'] = 'https'
```

### Database Security
- Never commit `.env` files
- Use strong database passwords
- Restrict database access by IP
- Regular backups

## Logging Configuration

Add logging to `app.py`:

```python
import logging
from logging.handlers import RotatingFileHandler

if not app.debug:
    handler = RotatingFileHandler('barapp.log', maxBytes=10000, backupCount=10)
    handler.setLevel(logging.INFO)
    app.logger.addHandler(handler)
```

## Backup Configuration

### Daily Backup Script

Create `backup.sh`:
```bash
#!/bin/bash
DATE=$(date +%Y%m%d)
cp backend/bar_management.db backups/bar_$DATE.db
# Optional: Upload to cloud storage
```

Schedule with cron:
```bash
0 2 * * * /path/to/backup.sh
```

## Monitoring

### Backend Health Check

Already implemented:
```
GET /health
```

### Frontend Error Tracking

Consider adding Sentry:
```bash
npm install @sentry/react
```

Then configure in `main.jsx`:
```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_DSN",
  environment: "production",
});
```

## Testing Configuration

### Backend Tests

Create `backend/test_app.py`:
```python
import unittest
from app import create_app

class TestAPI(unittest.TestCase):
    def setUp(self):
        self.app = create_app()
        self.client = self.app.test_client()
    
    def test_health(self):
        response = self.client.get('/health')
        self.assertEqual(response.status_code, 200)
```

Run tests:
```bash
python -m pytest backend/test_app.py
```

### Frontend Tests

Add Jest and React Testing Library:
```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom jest
```

## Scaling Configuration

### Load Balancing

For multiple backend instances:
1. Use Nginx as reverse proxy
2. Configure load balancing
3. Use separate database server

### Caching Layer

Add Redis:
```bash
pip install flask-caching
```

```python
from flask_caching import Cache

cache = Cache(app, config={'CACHE_TYPE': 'redis'})
```

## Troubleshooting Configuration Issues

### Issue: CORS Error
**Solution**: Check CORS origin in `app.py`
```python
CORS(app, origins=['http://localhost:5173'])
```

### Issue: Database Connection Error
**Solution**: Verify database URI and permissions
```bash
# Test connection
python -c "from models import db; db.create_all()"
```

### Issue: API Endpoints Not Responding
**Solution**: Verify blueprints are registered in `app.py`
```python
app.register_blueprint(staff_bp)
app.register_blueprint(table_bp)
# etc...
```

## Configuration Checklist

- [ ] Update API_BASE_URL for production
- [ ] Configure database (SQLite or PostgreSQL)
- [ ] Set CORS allowed origins
- [ ] Configure VAT rate
- [ ] Set low stock threshold
- [ ] Enable HTTPS in production
- [ ] Configure backups
- [ ] Set up monitoring
- [ ] Enable error tracking
- [ ] Configure environment variables

---

For more help, refer to the main README.md or individual component documentation.
