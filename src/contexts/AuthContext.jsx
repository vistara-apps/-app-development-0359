import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState({
    userId: 'user_123',
    email: 'demo@adspark.ai',
    subscriptionTier: 'pro',
    createdAt: new Date().toISOString()
  })

  const [campaigns, setCampaigns] = useState([
    {
      campaignId: 'camp_1',
      userId: 'user_123',
      name: 'Summer Sale Campaign',
      platform: 'google',
      budget: 1500,
      startDate: '2024-01-15',
      endDate: '2024-02-15',
      status: 'active',
      createdAt: '2024-01-15T00:00:00Z',
      performance: {
        impressions: 45000,
        clicks: 1200,
        conversions: 85,
        cost: 450,
        roas: 3.2
      }
    },
    {
      campaignId: 'camp_2',
      userId: 'user_123',
      name: 'Brand Awareness Q1',
      platform: 'meta',
      budget: 2000,
      startDate: '2024-01-01',
      endDate: '2024-03-31',
      status: 'active',
      createdAt: '2024-01-01T00:00:00Z',
      performance: {
        impressions: 120000,
        clicks: 2800,
        conversions: 156,
        cost: 680,
        roas: 4.1
      }
    }
  ])

  const addCampaign = (campaign) => {
    const newCampaign = {
      ...campaign,
      campaignId: `camp_${Date.now()}`,
      userId: user.userId,
      createdAt: new Date().toISOString(),
      performance: {
        impressions: 0,
        clicks: 0,
        conversions: 0,
        cost: 0,
        roas: 0
      }
    }
    setCampaigns(prev => [...prev, newCampaign])
    return newCampaign
  }

  const value = {
    user,
    campaigns,
    addCampaign,
    setUser,
    setCampaigns
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}