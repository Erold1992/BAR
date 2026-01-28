# 🍺 BarPro - Bar Management System

A comprehensive full-stack bar management system built with React + Tailwind CSS (frontend) and Python Flask (backend).

## Features

### Frontend (React + Tailwind CSS)
- ✨ Modern, responsive UI with beautiful styling
- 📊 **Dashboard** - Real-time overview of tables, sales, VAT, and staff
- 🛒 **Order Management** - Create orders, add items, track status, print receipts
- 🪑 **Table Management** - Add/remove tables, track occupancy status
- 🍽️ **Products Management** - Manage menu items, stock levels, pricing
- 👥 **Staff Management** - Add/remove staff, assign positions
- 📈 **Analytics** - Daily, weekly, monthly sales reports
- 📋 **VAT Reports** - Track VAT collected over various periods
- 🖨️ **Print Receipts** - Generate and print order receipts

### Backend (Python Flask)
- RESTful API with full CRUD operations
- Staff management (add, remove, update)
- Table management (add, remove, update)
- Product management with stock tracking
- Order management with automatic VAT calculation
- Real-time stock checks
- Sales analytics (daily, weekly, monthly)
- VAT tracking and reporting
- Automatic daily sales aggregation

## Project Structure

```
BAR/
├── frontend/                 # React + Tailwind CSS
│   ├── src/
│   │   ├── api/             # API client
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── backend/                  # Python Flask
    ├── app.py               # Main Flask app
    ├── models.py            # SQLAlchemy models
    ├── routes/
    │   ├── staff.py
    │   ├── tables.py
    │   ├── products.py
    │   ├── orders.py
    │   └── analytics.py
    ├── requirements.txt
    └── bar_management.db    # SQLite database
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (optional but recommended):
```bash
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run the Flask server:
```bash
python app.py
```

The backend will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## API Endpoints

### Staff Management
- `GET /api/staff` - Get all staff
- `GET /api/staff/<id>` - Get specific staff
- `POST /api/staff` - Create staff
- `PUT /api/staff/<id>` - Update staff
- `DELETE /api/staff/<id>` - Delete staff

### Table Management
- `GET /api/tables` - Get all tables
- `POST /api/tables` - Create table
- `PUT /api/tables/<id>` - Update table
- `DELETE /api/tables/<id>` - Delete table

### Product Management
- `GET /api/products` - Get all products (with category filter)
- `POST /api/products` - Create product
- `PUT /api/products/<id>` - Update product
- `PUT /api/products/<id>/stock` - Update stock
- `DELETE /api/products/<id>` - Delete product
- `GET /api/products/low-stock/check` - Check low stock items

### Order Management
- `GET /api/orders` - Get all orders (with status/table filters)
- `POST /api/orders` - Create order
- `POST /api/orders/<id>/add-item` - Add item to order
- `PUT /api/orders/<id>/status` - Update order status
- `DELETE /api/orders/<id>` - Cancel order

### Analytics
- `GET /api/analytics/daily` - Daily sales
- `GET /api/analytics/weekly` - Weekly sales
- `GET /api/analytics/monthly` - Monthly sales
- `GET /api/analytics/vat` - VAT report
- `GET /api/analytics/entrance` - Sales entrance report

## Database Schema

### Tables
- `staff` - Staff members
- `tables` - Restaurant tables
- `products` - Menu items
- `orders` - Customer orders
- `order_items` - Items in orders
- `daily_sales` - Daily sales summary

## Key Features

### Stock Management
- Real-time stock tracking
- Automatic stock deduction when items are ordered
- Low stock alerts (default threshold: 5 units)
- Furniture requirement tracking for products

### Order Management
- Create orders with multiple items
- Automatic VAT calculation (20%)
- Order status tracking (pending → completed → paid)
- Stock validation before order creation
- Automatic table status update

### Analytics & Reporting
- Daily sales tracking
- VAT calculation and reporting
- Sales entrance (revenue) analytics
- Period-based reports (day, week, month)
- Average order value calculations

### Print Functionality
- Receipt printing with order details
- VAT breakdown
- Professional formatting

## Technologies Used

### Frontend
- React 18
- Vite
- Tailwind CSS 3
- Axios (HTTP client)
- Lucide React (Icons)

### Backend
- Python 3
- Flask 2.3
- Flask-SQLAlchemy
- SQLite (can be upgraded to PostgreSQL)
- Flask-CORS

## Configuration

### Backend Configuration
Edit `app.py` to change:
- Database URI
- Server port
- Debug mode

### Frontend Configuration
Edit `src/api/client.js` to change:
- API base URL
- API request settings

## Development

### Adding New Features

1. **Backend**: Add routes in `routes/` folder
2. **Frontend**: Add pages in `src/pages/` folder
3. **Database**: Update models in `models.py`

### Database Migrations
If you modify models, delete `bar_management.db` and restart the server to recreate tables.

## Performance Optimizations

- Lazy loading of components
- Efficient database queries
- Responsive design for mobile and desktop
- Minimized re-renders with proper state management
- CSS utility classes with Tailwind for small bundle size

## Future Enhancements

- [ ] User authentication & authorization
- [ ] Advanced reporting with charts
- [ ] Inventory management system
- [ ] Customer loyalty program
- [ ] Online ordering integration
- [ ] Multi-location support
- [ ] Mobile app version
- [ ] Real-time notifications

## Troubleshooting

### Backend connection issues
- Ensure backend is running on `localhost:5000`
- Check CORS settings in `app.py`
- Verify API endpoint URLs in `src/api/client.js`

### Database issues
- Delete `bar_management.db` and restart server to reset
- Check SQLite is properly installed

### Frontend build issues
- Clear `node_modules` and reinstall: `npm install`
- Clear `.next` cache if exists
- Try `npm run build`

## License

MIT License - Feel free to use this project for your bar management needs!

## Support

For issues or questions, please check the code structure or create detailed bug reports.

---

**Happy Bar Managing!** 🍻
