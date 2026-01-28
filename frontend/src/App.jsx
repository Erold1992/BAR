import { useState } from 'react'
import './index.css'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Orders from './pages/Orders'
import Tables from './pages/Tables'
import Products from './pages/Products'
import Staff from './pages/Staff'
import Analytics from './pages/Analytics'
import VAT from './pages/VAT'
import { Sun } from 'lucide-react'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState('dashboard')

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen)

  const getPageTitle = () => {
    const titles = {
      dashboard: '📊 Dashboard',
      orders: '🛒 Orders',
      tables: '🪑 Tables',
      products: '🍽️ Products',
      staff: '👥 Staff',
      analytics: '📈 Analytics',
      vat: '📋 VAT Report'
    }
    return titles[currentPage] || 'BarPro'
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'orders':
        return <Orders />
      case 'tables':
        return <Tables />
      case 'products':
        return <Products />
      case 'staff':
        return <Staff />
      case 'analytics':
        return <Analytics />
      case 'vat':
        return <VAT />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 min-h-screen">
      <Sidebar
        isOpen={sidebarOpen}
        toggleSidebar={toggleSidebar}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      <main className="flex-1 md:ml-64 transition-all duration-300">
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm hidden md:block">
          <div className="flex items-center justify-between px-8 py-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">{getPageTitle()}</h1>
            <div className="flex items-center gap-4"><Sun size={20} className="text-yellow-500" /><div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">B</div></div>
          </div>
        </header>
        <div className="pt-20 md:pt-6 px-4 md:px-8 py-6 md:py-8 min-h-[calc(100vh-80px)]">
          {renderPage()}
        </div>
      </main>
    </div>
  )
}

export default App
