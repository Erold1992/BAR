# 🚀 BarPro - Quick Start Guide

Get your bar management system up and running in 5 minutes!

## Windows Quick Start

### 1. Backend Setup (Terminal 1)

```powershell
# Navigate to backend
cd .\backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
.\venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the server
python app.py
```

You should see:
```
 * Running on http://0.0.0.0:5000
```

### 2. Frontend Setup (Terminal 2)

```powershell
# Navigate to frontend
cd .\frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

You should see:
```
 VITE v5.0.1  ready in xxx ms
 ➜  Local:   http://localhost:5173/
```

### 3. Open Your Browser
Visit: `http://localhost:5173`

## macOS/Linux Quick Start

### 1. Backend Setup (Terminal 1)

```bash
# Navigate to backend
cd backend

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the server
python app.py
```

### 2. Frontend Setup (Terminal 2)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### 3. Open Your Browser
Visit: `http://localhost:5173`

## First Time Setup - Demo Data

Once the system is running, you can add demo data through the UI:

### 1. Add Tables
- Go to "Tables" menu
- Click "Add Table"
- Add tables 1-10 with capacity 4-6

### 2. Add Staff
- Go to "Staff" menu
- Click "Add Staff"
- Add a few staff members with different positions (waiter, bartender, manager)

### 3. Add Products
- Go to "Products" menu
- Click "Add Product"
- Add some sample drinks and food items with prices and stock

### 4. Create an Order
- Go to "Orders" menu
- Click "Create Order"
- Select a table, add items, and create the order

### 5. Check Dashboard
- Go to "Dashboard"
- See real-time updates on sales, VAT, and table occupancy

## System Usage

### Order Workflow
1. Create Order → Select Table + Items
2. Add Items → Increase quantity or add more items
3. Mark Completed → When order is ready
4. Mark Paid → When customer pays
5. Print Receipt → Optional

### Key Metrics
- **Dashboard**: Overview of all activities
- **Analytics**: Daily/Weekly/Monthly sales
- **VAT Report**: Tax collection tracking
- **Products**: Stock management and low stock alerts

## Troubleshooting

### Backend won't start
```
Error: ModuleNotFoundError: No module named 'flask'
Solution: Make sure virtual environment is activated and pip install -r requirements.txt was run
```

### Frontend won't start
```
Error: npm: command not found
Solution: Install Node.js from https://nodejs.org/
```

### Backend and Frontend can't communicate
```
Error: Network error when calling API
Solution: 
1. Make sure backend is running on http://localhost:5000
2. Check CORS is enabled in backend
3. Verify API_BASE_URL in frontend/src/api/client.js
```

### Database issues
```
Error: database is locked
Solution: Delete bar_management.db and restart backend
```

## Features to Try

✅ **Create an Order**
- Create a new order with multiple items
- Watch the order total calculate with VAT
- Print the receipt with all details

✅ **Track Stock**
- See product stock levels
- Get alerts for low stock items
- Update stock as items are sold

✅ **Monitor Sales**
- View daily sales on dashboard
- Check analytics for trends
- Review VAT collected

✅ **Manage Resources**
- Add/remove tables as needed
- Manage staff assignments
- Update product inventory

## Next Steps

1. **Customize**: Modify colors in `tailwind.config.js`
2. **Add Features**: Create new pages and API routes
3. **Deploy**: Use Vercel (frontend) + Heroku (backend)
4. **Database**: Upgrade to PostgreSQL for production

## Need Help?

Check the main README.md for:
- Full API documentation
- Database schema details
- Technology stack details
- Future enhancement ideas

---

**Enjoy managing your bar!** 🍺🎉
