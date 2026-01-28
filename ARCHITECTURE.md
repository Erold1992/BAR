# 🏗️ BarPro Architecture

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                        CLIENT BROWSER                                │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │         FRONTEND - React + Tailwind CSS (Port 5173)            │ │
│  │  ┌──────────────────────────────────────────────────────────┐  │ │
│  │  │  Sidebar Navigation                                      │  │ │
│  │  │  ├── Dashboard (Real-time overview)                      │  │ │
│  │  │  ├── Orders (Create, manage, print)                      │  │ │
│  │  │  ├── Tables (Add, remove, track status)                  │  │ │
│  │  │  ├── Products (Inventory, stock, pricing)                │  │ │
│  │  │  ├── Staff (Manage team)                                 │  │ │
│  │  │  ├── Analytics (Sales reports)                           │  │ │
│  │  │  └── VAT Report (Tax tracking)                           │  │ │
│  │  └──────────────────────────────────────────────────────────┘  │ │
│  │  ┌──────────────────────────────────────────────────────────┐  │ │
│  │  │  API Client (Axios)                                      │  │ │
│  │  │  - staffAPI                                              │  │ │
│  │  │  - tableAPI                                              │  │ │
│  │  │  - productAPI                                            │  │ │
│  │  │  - orderAPI                                              │  │ │
│  │  │  - analyticsAPI                                          │  │ │
│  │  └──────────────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────┘
                                │
                                │ HTTP/JSON
                                │ (CORS enabled)
                                ▼
┌─────────────────────────────────────────────────────────────────────┐
│                     BACKEND SERVER (Port 5000)                      │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │              Flask REST API                                    │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │ │
│  │  │ /api/staff   │  │ /api/tables  │  │ /api/products          │ │
│  │  │ CRUD Ops     │  │ CRUD Ops     │  │ CRUD + Stock │         │ │
│  │  └──────────────┘  └──────────────┘  └──────────────┘         │ │
│  │  ┌──────────────┐  ┌──────────────────────────────┐            │ │
│  │  │ /api/orders  │  │ /api/analytics              │            │ │
│  │  │ Manage Orders│  │ Daily/Weekly/Monthly Reports            │ │
│  │  │ VAT Calc     │  │ Sales & VAT Data            │            │ │
│  │  └──────────────┘  └──────────────────────────────┘            │ │
│  └────────────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │              Business Logic Layer                              │ │
│  │  ┌─────────────────────────────────────────────────────────┐  │ │
│  │  │ routes/staff.py    - Staff CRUD operations              │  │ │
│  │  │ routes/tables.py   - Table CRUD operations              │  │ │
│  │  │ routes/products.py - Product CRUD + stock management    │  │ │
│  │  │ routes/orders.py   - Order logic + VAT calculation      │  │ │
│  │  │ routes/analytics.py- Sales & VAT aggregation            │  │ │
│  │  └─────────────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │              Data Models (SQLAlchemy ORM)                      │ │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │ │
│  │  │ Staff       │  │ Table       │  │ Product    │             │ │
│  │  │ - id        │  │ - id        │  │ - id       │             │ │
│  │  │ - name      │  │ - number    │  │ - name     │             │ │
│  │  │ - position  │  │ - capacity  │  │ - price    │             │ │
│  │  │ - phone     │  │ - status    │  │ - stock    │             │ │
│  │  └─────────────┘  └─────────────┘  └─────────────┘             │ │
│  │  ┌──────────────────┐  ┌──────────────────┐                    │ │
│  │  │ Order            │  │ DailySales       │                    │ │
│  │  │ - id             │  │ - date           │                    │ │
│  │  │ - table_id (FK)  │  │ - total_sales    │                    │ │
│  │  │ - staff_id (FK)  │  │ - total_vat      │                    │ │
│  │  │ - status         │  │ - orders_count   │                    │ │
│  │  │ - total_amount   │  └──────────────────┘                    │ │
│  │  │ - vat_amount     │   ┌──────────────────┐                   │ │
│  │  └──────────────────┘   │ OrderItem        │                   │ │
│  │                         │ - order_id (FK)  │                   │ │
│  │                         │ - product_id(FK) │                   │ │
│  │                         │ - quantity       │                   │ │
│  │                         │ - unit_price     │                   │ │
│  │                         └──────────────────┘                   │ │
│  └────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────┘
                                │
                                │ SQL Queries
                                ▼
┌─────────────────────────────────────────────────────────────────────┐
│                       DATABASE LAYER                                 │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │                    SQLite Database                             │ │
│  │  ┌──────────────────────────────────────────────────────────┐ │ │
│  │  │ Tables:                                                  │ │ │
│  │  │ ├── staff (Staff members)                               │ │ │
│  │  │ ├── tables (Table inventory)                            │ │ │
│  │  │ ├── products (Menu items)                               │ │ │
│  │  │ ├── orders (Customer orders)                            │ │ │
│  │  │ ├── order_items (Items in orders)                       │ │ │
│  │  │ └── daily_sales (Aggregated sales data)                 │ │ │
│  │  │                                                          │ │ │
│  │  │ Relationships:                                           │ │ │
│  │  │ ├── orders → staff (staff_id)                           │ │ │
│  │  │ ├── orders → tables (table_id)                          │ │ │
│  │  │ ├── order_items → orders (order_id)                     │ │ │
│  │  │ └── order_items → products (product_id)                 │ │ │
│  │  └──────────────────────────────────────────────────────────┘ │ │
│  │                                                                 │ │
│  │  File: backend/bar_management.db                              │ │
│  └────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
```

## Data Flow Diagram

### Order Creation Flow

```
USER CREATES ORDER (Frontend)
    │
    ├─→ Select Table
    ├─→ Select Staff (Optional)
    ├─→ Select Products + Quantities
    │
    ▼
Frontend validates stock availability
    │
    ▼
POST /api/orders (JSON with table_id, staff_id, items[])
    │
    ▼
Backend Route: orderAPI.create()
    │
    ├─→ Validate table exists
    ├─→ Validate all products exist
    ├─→ Check stock availability for each item
    │
    ▼
Create Order Transaction
    │
    ├─→ Insert order record
    ├─→ Insert order_item records (for each product)
    ├─→ Deduct stock from products
    ├─→ Update table status to 'occupied'
    ├─→ Calculate totals with VAT (20%)
    │
    ▼
Response: Order created with ID and details
    │
    ▼
Frontend updates displays (tables, orders, totals)
    │
    ▼
User sees order on dashboard
```

### Payment Flow

```
ORDER IS COMPLETED
    │
    ▼
User clicks "Mark Paid"
    │
    ▼
PUT /api/orders/<id>/status {status: 'paid'}
    │
    ▼
Backend processes payment
    │
    ├─→ Update order status to 'paid'
    ├─→ Update table status to 'available'
    ├─→ Create/Update DailySales record
    │   ├─→ Add order total_amount
    │   ├─→ Add order vat_amount
    │   └─→ Increment orders_count
    │
    ▼
Frontend updates
    │
    ├─→ Remove order from pending
    ├─→ Update table status to available
    ├─→ Update dashboard metrics
    │
    ▼
User can print receipt
    │
    ▼
Receipt shows:
    ├─→ Order details
    ├─→ Items with prices
    ├─→ Subtotal
    ├─→ VAT amount (20%)
    └─→ Total amount
```

## Request/Response Flow

### Example: Create Order Request

```
Frontend (App.jsx)
    │
    ├─→ State: formData { table_id, staff_id, items[] }
    │
    ▼
API Client (src/api/client.js)
    │
    ├─→ POST http://localhost:5000/api/orders
    ├─→ Headers: { Content-Type: application/json }
    └─→ Body: { 
          table_id: 1,
          staff_id: 1,
          items: [
            { product_id: 1, quantity: 2 },
            { product_id: 5, quantity: 1 }
          ]
        }
    │
    ▼
Backend (routes/orders.py)
    │
    ├─→ Receive request
    ├─→ Extract JSON data
    ├─→ Validate data
    ├─→ Check stock
    ├─→ Create order in database
    ├─→ Update stock
    ├─→ Calculate VAT
    │
    ▼
Response: 201 Created
{
  "id": 42,
  "table_id": 1,
  "staff_id": 1,
  "status": "pending",
  "total_amount": 85.50,
  "vat_amount": 14.25,
  "items": [
    {
      "id": 1,
      "product_id": 1,
      "product_name": "Beer",
      "quantity": 2,
      "unit_price": 5.99,
      "total": 11.98
    },
    ...
  ],
  "created_at": "2024-01-28T10:30:00"
}
    │
    ▼
Frontend (Orders.jsx)
    │
    ├─→ Receive response
    ├─→ Update state with new order
    ├─→ Update UI
    ├─→ Show success message
    └─→ Clear form
```

## Component Hierarchy

```
App (Main Component)
├── Sidebar
│   ├── Menu Items
│   └── User Options
│
├── Main Content Area
│   ├── Dashboard (Page)
│   │   ├── StatCard (x6)
│   │   ├── TableStatusGrid
│   │   └── QuickTips
│   │
│   ├── Orders (Page)
│   │   ├── OrderForm
│   │   ├── ProductSelector
│   │   └── OrderCards
│   │
│   ├── Tables (Page)
│   │   ├── AddTableForm
│   │   └── TableGrid
│   │
│   ├── Products (Page)
│   │   ├── ProductForm
│   │   ├── CategoryFilter
│   │   └── ProductCards
│   │
│   ├── Staff (Page)
│   │   ├── StaffForm
│   │   └── StaffCards
│   │
│   ├── Analytics (Page)
│   │   ├── PeriodSelector
│   │   ├── StatCards
│   │   └── DataTable
│   │
│   └── VAT (Page)
│       ├── PeriodSelector
│       ├── VATCards
│       └── BreakdownTable
```

## State Management

```
Global State (App.jsx)
├── currentPage: string (dashboard, orders, etc.)
├── sidebarOpen: boolean (mobile menu)
└── Theme: implicit (Tailwind classes)

Local Component States
├── Dashboard: tables[], stats{}
├── Orders: orders[], products[], tables[], staff[]
├── Tables: tables[], showForm, editingId
├── Products: products[], category, stock
├── Staff: staff[], showForm, editingId
├── Analytics: period, data, loading
└── VAT: period, data, loading
```

## Key Design Patterns

### 1. API Client Pattern
Centralized API calls in `src/api/client.js` with organized methods:
```javascript
staffAPI.getAll(), staffAPI.create(), etc.
tableAPI.getAll(), tableAPI.create(), etc.
```

### 2. Page Component Pattern
Each page handles its own state and data fetching

### 3. Card Component Pattern
Reusable UI components for displaying data

### 4. Form Pattern
Controlled inputs with validation

### 5. Status-based UI
Different rendering based on order/table status

## Error Handling Flow

```
Frontend Action
    │
    ▼
Try API Call
    │
    ├─ Success (200-201) ──→ Update State ──→ Show Data
    │
    ├─ Error (400-404) ──→ Show Error Message ──→ Retry Option
    │
    └─ Error (500+) ──→ Show Server Error ──→ Contact Support
```

---

This architecture provides:
- ✅ Clean separation of concerns
- ✅ Scalable API design
- ✅ Efficient data flow
- ✅ Responsive UI
- ✅ Real-time updates
- ✅ Data integrity
- ✅ Error handling
- ✅ Easy maintenance
