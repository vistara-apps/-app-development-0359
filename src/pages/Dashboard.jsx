import React from 'react'
import { Link } from 'react-router-dom'
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  Target,
  Plus,
  BarChart3
} from 'lucide-react'
import DashboardCard from '../components/DashboardCard'
import Button from '../components/Button'
import { useAuth } from '../contexts/AuthContext'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const Dashboard = () => {
  const { campaigns } = useAuth()

  // Calculate total metrics from all campaigns
  const totalMetrics = campaigns.reduce((acc, campaign) => {
    acc.budget += campaign.budget
    acc.cost += campaign.performance.cost
    acc.conversions += campaign.performance.conversions
    acc.impressions += campaign.performance.impressions
    return acc
  }, { budget: 0, cost: 0, conversions: 0, impressions: 0 })

  const avgROAS = campaigns.reduce((acc, campaign) => acc + campaign.performance.roas, 0) / campaigns.length

  // Mock chart data
  const chartData = [
    { name: 'Week 1', roas: 2.1, spend: 120 },
    { name: 'Week 2', roas: 2.8, spend: 180 },
    { name: 'Week 3', roas: 3.2, spend: 220 },
    { name: 'Week 4', roas: 3.7, spend: 280 },
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Monitor your ad campaigns and AI-driven insights</p>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <div className="flex space-x-4">
          <Link to="/campaigns/new">
            <Button variant="primary" className="flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Create Campaign</span>
            </Button>
          </Link>
          <Link to="/insights">
            <Button variant="outline" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span>View Insights</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <DashboardCard
          title="Total Ad Spend"
          value={`$${totalMetrics.cost.toLocaleString()}`}
          change="+12.5%"
          trend="up"
          icon={DollarSign}
        />
        <DashboardCard
          title="Average ROAS"
          value={`${avgROAS.toFixed(1)}x`}
          change="+0.8x"
          trend="up"
          icon={TrendingUp}
        />
        <DashboardCard
          title="Total Conversions"
          value={totalMetrics.conversions.toLocaleString()}
          change="+24.1%"
          trend="up"
          icon={Target}
        />
        <DashboardCard
          title="Reach"
          value={`${(totalMetrics.impressions / 1000).toFixed(0)}K`}
          change="+18.2%"
          trend="up"
          icon={Users}
        />
      </div>

      {/* Performance Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-surface rounded-lg shadow-card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">ROAS Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="roas" 
                stroke="hsl(160 70% 45%)" 
                strokeWidth={3}
                dot={{ fill: 'hsl(160 70% 45%)', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-surface rounded-lg shadow-card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Campaigns</h3>
          <div className="space-y-4">
            {campaigns.slice(0, 3).map((campaign) => (
              <div key={campaign.campaignId} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div>
                  <h4 className="font-medium text-gray-900">{campaign.name}</h4>
                  <p className="text-sm text-gray-500 capitalize">{campaign.platform} • {campaign.status}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{campaign.performance.roas.toFixed(1)}x ROAS</p>
                  <p className="text-sm text-gray-500">${campaign.performance.cost}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <Link to="/campaigns">
              <Button variant="outline" size="sm" className="w-full">
                View All Campaigns
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* AI Recommendations Preview */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">AI Recommendations</h3>
          <Link to="/insights">
            <Button variant="outline" size="sm">View All</Button>
          </Link>
        </div>
        <div className="space-y-3">
          <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-md">
            <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2" />
            <div>
              <p className="font-medium text-gray-900">Budget Reallocation Opportunity</p>
              <p className="text-sm text-gray-600">Your 25-34 demographic is outperforming. Consider increasing budget allocation by 25%.</p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-md">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
            <div>
              <p className="font-medium text-gray-900">Creative Refresh Needed</p>
              <p className="text-sm text-gray-600">Ad fatigue detected on Summer Sale Campaign. Test new creatives to maintain performance.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard