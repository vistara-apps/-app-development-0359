import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Home, 
  Target, 
  Plus, 
  BarChart3, 
  Settings, 
  Zap 
} from 'lucide-react'

const Sidebar = () => {
  const location = useLocation()

  const navigation = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Campaigns', href: '/campaigns', icon: Target },
    { name: 'New Campaign', href: '/campaigns/new', icon: Plus },
    { name: 'Insights', href: '/insights', icon: BarChart3 },
    { name: 'Settings', href: '/settings', icon: Settings },
  ]

  return (
    <div className="w-64 bg-surface shadow-card border-r border-gray-200">
      <div className="p-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">AdSpark AI</h1>
            <p className="text-sm text-gray-500">AI Ad Strategist</p>
          </div>
        </div>
      </div>

      <nav className="px-4 pb-4">
        <ul className="space-y-2">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href
            return (
              <li key={item.name}>
                <Link
                  to={item.href}
                  className={`flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <item.icon className="mr-3 h-5 w-5" />
                  {item.name}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-surface">
        <div className="text-sm text-gray-600">
          <div className="font-medium">Pro Plan</div>
          <div className="text-xs text-gray-500">5 campaigns remaining</div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar