import React, { useState } from 'react'
import { User, CreditCard, Bell, Shield, HelpCircle } from 'lucide-react'
import Button from '../components/Button'
import TextInput from '../components/TextInput'
import { useAuth } from '../contexts/AuthContext'

const Settings = () => {
  const { user, setUser } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')
  const [formData, setFormData] = useState({
    email: user.email,
    name: 'Demo User',
    company: 'AdSpark Demo',
    notifications: {
      email: true,
      performance: true,
      budget: true,
      insights: false
    }
  })

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'billing', name: 'Billing', icon: CreditCard },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'help', name: 'Help', icon: HelpCircle },
  ]

  const subscriptionPlans = [
    {
      name: 'Free',
      price: '$0',
      features: ['1 campaign', '$500 ad spend cap', 'Basic AI insights'],
      current: user.subscriptionTier === 'free'
    },
    {
      name: 'Pro',
      price: '$49',
      features: ['5 campaigns', '$5K ad spend cap', 'Advanced AI optimization', 'Priority support'],
      current: user.subscriptionTier === 'pro'
    },
    {
      name: 'Premium',
      price: '$99',
      features: ['Unlimited campaigns', '$20K ad spend cap', 'Full AI suite', 'Dedicated account manager'],
      current: user.subscriptionTier === 'premium'
    }
  ]

  const handleSave = () => {
    setUser(prev => ({
      ...prev,
      email: formData.email
    }))
    alert('Settings saved successfully!')
  }

  const renderProfileTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextInput
            label="Full Name"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
          />
          <TextInput
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
          />
          <TextInput
            label="Company"
            value={formData.company}
            onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
          />
        </div>
      </div>
      
      <div className="pt-4 border-t border-gray-200">
        <Button onClick={handleSave}>Save Changes</Button>
      </div>
    </div>
  )

  const renderBillingTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Subscription Plans</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {subscriptionPlans.map((plan) => (
            <div key={plan.name} className={`border-2 rounded-lg p-6 ${
              plan.current 
                ? 'border-primary bg-blue-50' 
                : 'border-gray-200 hover:border-gray-300'
            }`}>
              <div className="text-center">
                <h4 className="text-xl font-bold text-gray-900">{plan.name}</h4>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {plan.price}
                  <span className="text-sm font-normal text-gray-500">/month</span>
                </p>
              </div>
              
              <ul className="mt-4 space-y-2">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm text-gray-600">
                    <span className="w-4 h-4 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs mr-2">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="mt-6">
                <Button
                  variant={plan.current ? 'secondary' : 'primary'}
                  className="w-full"
                  disabled={plan.current}
                >
                  {plan.current ? 'Current Plan' : 'Upgrade'}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-gray-50 rounded-lg p-6">
        <h4 className="font-semibold text-gray-900 mb-2">Billing Information</h4>
        <p className="text-gray-600 mb-4">Next billing date: February 15, 2024</p>
        <Button variant="outline">Update Payment Method</Button>
      </div>
    </div>
  )

  const renderNotificationsTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Notification Preferences</h3>
        <div className="space-y-4">
          {Object.entries(formData.notifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between py-3 border-b border-gray-200">
              <div>
                <h4 className="font-medium text-gray-900 capitalize">
                  {key === 'email' ? 'Email Notifications' : 
                   key === 'performance' ? 'Performance Alerts' :
                   key === 'budget' ? 'Budget Warnings' : 
                   'AI Insights'}
                </h4>
                <p className="text-sm text-gray-600">
                  {key === 'email' ? 'Receive general updates via email' :
                   key === 'performance' ? 'Get notified when campaigns underperform' :
                   key === 'budget' ? 'Alert when approaching budget limits' :
                   'Weekly AI-generated insights and recommendations'}
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={value}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    notifications: { ...prev.notifications, [key]: e.target.checked }
                  }))}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          ))}
        </div>
      </div>
      
      <div className="pt-4 border-t border-gray-200">
        <Button onClick={handleSave}>Save Preferences</Button>
      </div>
    </div>
  )

  const renderSecurityTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Security Settings</h3>
        <div className="space-y-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Two-Factor Authentication</h4>
            <p className="text-sm text-gray-600 mb-3">Add an extra layer of security to your account</p>
            <Button variant="outline" size="sm">Enable 2FA</Button>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">API Access</h4>
            <p className="text-sm text-gray-600 mb-3">Manage API keys for third-party integrations</p>
            <Button variant="outline" size="sm">Manage API Keys</Button>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Connected Accounts</h4>
            <p className="text-sm text-gray-600 mb-3">Manage connected ad platforms and services</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">Google Ads</span>
                <span className="text-sm text-green-600">Connected</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Meta Business</span>
                <span className="text-sm text-gray-500">Not connected</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderHelpTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Help & Support</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-2">Documentation</h4>
            <p className="text-gray-600 mb-4">Learn how to use AdSpark AI effectively</p>
            <Button variant="outline" size="sm">View Docs</Button>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-2">Contact Support</h4>
            <p className="text-gray-600 mb-4">Get help from our support team</p>
            <Button variant="outline" size="sm">Contact Us</Button>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-2">Video Tutorials</h4>
            <p className="text-gray-600 mb-4">Watch step-by-step guides</p>
            <Button variant="outline" size="sm">Watch Videos</Button>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-2">Feature Requests</h4>
            <p className="text-gray-600 mb-4">Suggest new features or improvements</p>
            <Button variant="outline" size="sm">Submit Request</Button>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Manage your account preferences and configurations</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Navigation */}
        <div className="lg:w-64">
          <nav className="space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <tab.icon className="mr-3 h-5 w-5" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          <div className="bg-surface rounded-lg shadow-card p-6">
            {activeTab === 'profile' && renderProfileTab()}
            {activeTab === 'billing' && renderBillingTab()}
            {activeTab === 'notifications' && renderNotificationsTab()}
            {activeTab === 'security' && renderSecurityTab()}
            {activeTab === 'help' && renderHelpTab()}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings