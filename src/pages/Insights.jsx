import React, { useState, useEffect } from 'react'
import { Sparkles, TrendingUp, Target, DollarSign } from 'lucide-react'
import AIResultsDisplay from '../components/AIResultsDisplay'
import DashboardCard from '../components/DashboardCard'
import Button from '../components/Button'
import { useAuth } from '../contexts/AuthContext'
import { generateInsights } from '../services/aiService'

const Insights = () => {
  const { campaigns } = useAuth()
  const [insights, setInsights] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadInsights = async () => {
      setIsLoading(true)
      try {
        const campaignData = campaigns.map(campaign => ({
          name: campaign.name,
          platform: campaign.platform,
          performance: campaign.performance,
          budget: campaign.budget
        }))
        
        const aiInsights = await generateInsights(campaignData)
        setInsights(aiInsights)
      } catch (error) {
        console.error('Error loading insights:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadInsights()
  }, [campaigns])

  const refreshInsights = async () => {
    await loadInsights()
  }

  // Calculate key metrics for insight cards
  const totalSpend = campaigns.reduce((acc, c) => acc + c.performance.cost, 0)
  const totalConversions = campaigns.reduce((acc, c) => acc + c.performance.conversions, 0)
  const avgROAS = campaigns.reduce((acc, c) => acc + c.performance.roas, 0) / campaigns.length

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Insights</h1>
          <p className="text-gray-600">Discover optimization opportunities powered by AI</p>
        </div>
        <Button 
          onClick={refreshInsights}
          variant="outline"
          className="flex items-center space-x-2"
        >
          <Sparkles className="h-4 w-4" />
          <span>Refresh Insights</span>
        </Button>
      </div>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <DashboardCard
          title="Optimization Score"
          value="73/100"
          change="+8 points"
          trend="up"
          icon={TrendingUp}
          variant="compact"
        />
        <DashboardCard
          title="Potential Savings"
          value="$2,340"
          change="+12%"
          trend="up"
          icon={DollarSign}
          variant="compact"
        />
        <DashboardCard
          title="Growth Opportunities"
          value="5"
          change="+2"
          trend="up"
          icon={Target}
          variant="compact"
        />
      </div>

      {/* AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-surface rounded-lg shadow-card p-6">
          {isLoading ? (
            <div className="animate-pulse">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-5 h-5 bg-gray-300 rounded"></div>
                <div className="h-6 bg-gray-300 rounded w-48"></div>
              </div>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="border border-gray-200 rounded-lg p-4">
                    <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-300 rounded w-full"></div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <AIResultsDisplay
              results={insights}
              variant="insights"
            />
          )}
        </div>

        {/* Performance Breakdown */}
        <div className="bg-surface rounded-lg shadow-card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Campaign Performance</h3>
          <div className="space-y-4">
            {campaigns.map((campaign) => (
              <div key={campaign.campaignId} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-gray-900">{campaign.name}</h4>
                  <span className={`text-sm font-medium px-2 py-1 rounded ${
                    campaign.performance.roas >= 3 
                      ? 'bg-green-100 text-green-800' 
                      : campaign.performance.roas >= 2 
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {campaign.performance.roas.toFixed(1)}x ROAS
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Spend:</span>
                    <span className="ml-2 font-medium">${campaign.performance.cost}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Conversions:</span>
                    <span className="ml-2 font-medium">{campaign.performance.conversions}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">CTR:</span>
                    <span className="ml-2 font-medium">
                      {((campaign.performance.clicks / campaign.performance.impressions) * 100).toFixed(2)}%
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">CPC:</span>
                    <span className="ml-2 font-medium">
                      ${(campaign.performance.cost / campaign.performance.clicks).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Performance Bar */}
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Performance Score</span>
                    <span>{Math.min(Math.round(campaign.performance.roas * 25), 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-accent h-2 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(campaign.performance.roas * 25, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommended Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors">
            <div className="text-accent mb-2">📊</div>
            <h4 className="font-medium text-gray-900 mb-1">Optimize Budgets</h4>
            <p className="text-sm text-gray-600">Reallocate $500 to high-performing segments</p>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors">
            <div className="text-accent mb-2">🎨</div>
            <h4 className="font-medium text-gray-900 mb-1">Test New Creatives</h4>
            <p className="text-sm text-gray-600">Generate fresh ad variations for tired campaigns</p>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors">
            <div className="text-accent mb-2">🎯</div>
            <h4 className="font-medium text-gray-900 mb-1">Expand Targeting</h4>
            <p className="text-sm text-gray-600">Reach 40% more qualified prospects</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Insights