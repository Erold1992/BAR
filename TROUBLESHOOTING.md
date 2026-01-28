# 🔧 BarPro Troubleshooting Guide

## Common Issues and Solutions

---

## Backend Issues

### Issue 1: ModuleNotFoundError: No module named 'flask'

**Error Message:**
```
ModuleNotFoundError: No module named 'flask'
```

**Cause:** Virtual environment not activated or dependencies not installed

**Solution:**
```bash
# Windows
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt

# macOS/Linux
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

---

### Issue 2: Address already in use on port 5000

**Error Message:**
```
OSError: [Errno 48] Address already in use
Address already in use (:5000)
```

**Cause:** Another application is using port 5000

**Solution:**

**Windows:**
```powershell
# Find and kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or use a different port
# Edit app.py: app.run(port=5001)
```

**macOS/Linux:**
```bash
# Find process
lsof -i :5000

# Kill process
kill -9 <PID>

# Or use a different port
# Edit app.py: app.run(port=5001)
```

---

### Issue 3: Database locked error

**Error Message:**
```
sqlite3.OperationalError: database is locked
```

**Cause:** Database file is being accessed by multiple processes

**Solution:**
```bash
# Delete the database file and restart
cd backend
rm bar_management.db
python app.py
```

---

### Issue 4: CORS Error - No 'Access-Control-Allow-Origin'

**Error Message:**
```
Access to XMLHttpRequest at 'http://localhost:5000/api/...' 
from origin 'http://localhost:5173' has been blocked by CORS policy
```

**Cause:** CORS not properly configured or backend not running

**Solution:**
```python
# In app.py, verify CORS is imported and used:
from flask_cors import CORS

CORS(app)  # Allows all origins in development

# For production, restrict origins:
CORS(app, origins=['http://yourdomain.com'])
```

---

### Issue 5: Port 5000 not responding

**Error Message:**
```
Connection refused
Network error
Cannot reach http://localhost:5000
```

**Cause:** Backend server not running

**Solution:**
1. Make sure Flask app is running:
```bash
cd backend
python app.py
```

2. Check output shows:
```
Running on http://0.0.0.0:5000
```

3. Verify firewall isn't blocking port 5000

---

### Issue 6: AttributeError: Flask app not initialized

**Error Message:**
```
AttributeError: 'NoneType' object has no attribute 'app_context'
```

**Cause:** Database models not properly initialized

**Solution:**
```python
# In app.py, ensure db.init_app is called:
from models import db

db.init_app(app)

with app.app_context():
    db.create_all()
```

---

## Frontend Issues

### Issue 7: npm: command not found

**Error Message:**
```
npm: command not found
bash: npm: command not found
```

**Cause:** Node.js not installed

**Solution:**
1. Install Node.js from https://nodejs.org/
2. Restart terminal
3. Run: `npm --version` to verify

---

### Issue 8: Cannot find module 'react'

**Error Message:**
```
Cannot find module 'react'
```

**Cause:** Dependencies not installed

**Solution:**
```bash
cd frontend
npm install

# If still failing, clear cache
npm cache clean --force
rm -rf node_modules
npm install
```

---

### Issue 9: Port 5173 already in use

**Error Message:**
```
Port 5173 is in use
EADDRINUSE: address already in use :::5173
```

**Cause:** Another dev server is running

**Solution:**

**Windows:**
```powershell
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

**macOS/Linux:**
```bash
lsof -i :5173
kill -9 <PID>
```

Or use different port in `vite.config.js`:
```javascript
export default {
  server: {
    port: 5174,
  },
}
```

---

### Issue 10: CSS not loading / Tailwind not working

**Error Message:**
```
Styles not applied
No styling visible
```

**Cause:** Tailwind CSS not properly configured

**Solution:**
1. Verify `tailwind.config.js` exists:
```javascript
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // ...
}
```

2. Verify `index.css` has Tailwind imports:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

3. Rebuild:
```bash
npm run build
npm run dev
```

---

### Issue 11: API calls return 404

**Error Message:**
```
404 Not Found
Endpoint not found
```

**Cause:** Wrong API endpoint or backend route not registered

**Solution:**
1. Check API base URL in `src/api/client.js`:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

2. Verify backend has the route registered in `app.py`:
```python
app.register_blueprint(staff_bp)
app.register_blueprint(table_bp)
app.register_blueprint(product_bp)
app.register_blueprint(order_bp)
app.register_blueprint(analytics_bp)
```

3. Check route path matches:
- Frontend: `/api/staff`
- Backend: `/staff` + prefix `/api` = `/api/staff`

---

### Issue 12: Blank page or white screen

**Error Message:**
```
No content displayed
React app not rendering
```

**Cause:** React not properly initialized

**Solution:**
1. Check browser console for errors (F12)
2. Verify `main.jsx` exports App correctly
3. Verify `index.html` has `<div id="root"></div>`
4. Check `App.jsx` returns valid JSX

```javascript
// main.jsx should have:
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

---

## Network Issues

### Issue 13: Cannot communicate between frontend and backend

**Error Messages:**
```
Network error
ERR_CONNECTION_REFUSED
CORS error
```

**Checklist:**
- ✅ Backend running on http://localhost:5000
- ✅ Frontend running on http://localhost:5173
- ✅ Frontend API URL is `http://localhost:5000/api`
- ✅ CORS enabled in backend
- ✅ Both on same network/machine
- ✅ Firewall not blocking ports

**Solution:**
1. Test backend manually:
```bash
curl http://localhost:5000/health
# Should return: {"status": "ok"}
```

2. Test API endpoint:
```bash
curl http://localhost:5000/api/staff
# Should return: []
```

3. If frontend can't reach:
   - Check API_BASE_URL in `client.js`
   - Check CORS settings in Flask
   - Check firewall/antivirus

---

### Issue 14: Slow API responses

**Cause:** Large dataset, inefficient queries, network issues

**Solution:**
1. Add pagination to large endpoints
2. Index frequently queried columns
3. Use database query optimization
4. Check network latency

---

## Data Issues

### Issue 15: Data not persisting after refresh

**Error:** Orders/products disappear after page reload

**Cause:** Data in memory only, database not saving

**Solution:**
1. Verify database file exists: `backend/bar_management.db`
2. Check database is being used:
```python
# In app.py
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///bar_management.db'
```

3. Verify transactions are committed:
```python
db.session.add(item)
db.session.commit()  # This is important
```

---

### Issue 16: Duplicate entries in database

**Cause:** Session not properly managed

**Solution:**
1. Always call `db.session.commit()` after changes
2. Use `db.session.rollback()` on errors
3. Avoid creating objects multiple times

---

### Issue 17: Stock not deducting from orders

**Error:** Inventory doesn't decrease when orders are created

**Cause:** Stock update not implemented or transaction failed

**Solution:**
Verify in `routes/orders.py`:
```python
# When creating order items
for item_data in data.get('items', []):
    product = Product.query.get(item_data['product_id'])
    quantity = item_data.get('quantity', 1)
    
    # This is critical:
    product.stock -= quantity
    db.session.add(product)

db.session.commit()  # Don't forget!
```

---

## Development Issues

### Issue 18: Hot reload not working

**Frontend changes not reflecting without restart**

**Cause:** Vite hot reload misconfigured

**Solution:**
```bash
# Try restarting dev server
npm run dev

# If still not working:
rm -rf node_modules/.vite
npm run dev
```

---

### Issue 19: Changes don't appear in database

**Backend code changes not reflected**

**Cause:** Old process still running

**Solution:**
1. Stop Flask server (Ctrl+C)
2. Wait for clean shutdown
3. Restart: `python app.py`

---

### Issue 20: Memory leaks or performance degradation

**Cause:** Inefficient state management or database connections

**Solution:**
1. Check for memory leaks in browser DevTools
2. Limit number of requests
3. Implement pagination
4. Close database connections properly

---

## Advanced Troubleshooting

### Enable Debug Mode

**Backend:**
```python
# In app.py
if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
```

**Frontend (Browser DevTools):**
- Press F12 to open Developer Tools
- Check Console tab for errors
- Check Network tab for API calls

---

### Check Logs

**Backend logs** - shown in terminal:
```
(venv) $ python app.py
Running on http://0.0.0.0:5000
[2024-01-28 10:00:00] POST /api/orders -> 201
[2024-01-28 10:00:01] GET /api/products -> 200
```

**Frontend logs** - check browser console:
- Right-click → Inspect → Console tab
- Look for red error messages

---

### Database Debugging

**Check database contents:**
```bash
# Install sqlite3 CLI if not available
sqlite3 backend/bar_management.db

# In sqlite3 shell:
.tables                    # Show all tables
SELECT COUNT(*) FROM orders;  # Count orders
SELECT * FROM orders;     # View orders
.schema orders             # View table structure
.quit                      # Exit
```

---

### Test API Endpoints

**Using curl (command line):**
```bash
# Test health check
curl http://localhost:5000/health

# Get all staff
curl http://localhost:5000/api/staff

# Get all products
curl http://localhost:5000/api/products

# Create staff (with JSON)
curl -X POST http://localhost:5000/api/staff \
  -H "Content-Type: application/json" \
  -d '{"name": "John", "position": "waiter", "phone": "555-0101"}'
```

**Using Postman:** (GUI API testing tool)
1. Download from https://www.postman.com/
2. Create requests visually
3. Easy testing and debugging

---

## Getting Help

1. **Check logs first** - Most issues show error messages
2. **Verify setup** - Follow QUICKSTART.md again
3. **Search errors** - Google the error message
4. **Check code** - Read through relevant files
5. **Check documentation** - See README.md and guides

---

## Emergency Reset

If everything is broken:

```bash
# Backend reset
cd backend
rm bar_management.db  # Delete database
rm -rf venv           # Delete virtual environment
python -m venv venv   # Recreate venv
.\venv\Scripts\activate
pip install -r requirements.txt
python app.py

# Frontend reset
cd frontend
rm -rf node_modules   # Delete modules
npm cache clean --force
npm install
npm run dev
```

---

## Still Having Issues?

### Checklist before asking for help:
- ✅ Tried the solution steps above
- ✅ Restarted both frontend and backend
- ✅ Checked browser console for errors
- ✅ Verified all prerequisites installed
- ✅ Followed QUICKSTART.md exactly
- ✅ Checked firewall settings
- ✅ Clear browser cache (Ctrl+Shift+Del)

### When reporting issues:
1. Include error message (full text)
2. Include step-by-step reproduction
3. Include terminal output
4. Include browser console errors (F12)
5. Describe what you expected vs. what happened

---

**Remember:** Most issues are solved by:
1. Restarting the servers
2. Clearing caches
3. Reinstalling dependencies
4. Checking error messages carefully

Good luck! 🍺
