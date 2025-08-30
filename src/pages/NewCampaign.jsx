import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, Loader2 } from 'lucide-react'
import Button from '../components/Button'
import TextInput from '../components/TextInput'
import AIResultsDisplay from '../components/AIResultsDisplay'
import { useAuth } from '../contexts/AuthContext'
import { generateAdCreatives } from '../services/aiService'

const NewCampaign = () => {
  const navigate = useNavigate()
  const { addCampaign } = useAuth()
  
  const [formData, setFormData] = useState({
    name: '',
    platform: 'google',
    budget: '',
    objective: '',
    targetAudience: '',
    productDescription: ''
  })
  
  const [aiResults, setAiResults] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedCreative, setSelectedCreative] = useState(null)

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const generateCreatives = async () => {
    if (!formData.productDescription || !formData.targetAudience) {
      alert('Please fill in product description and target audience first')
      return
    }

    setIsGenerating(true)
    try {
      const prompt = `Product/Service: ${formData.productDescription}
      Target Audience: ${formData.targetAudience}
      Campaign Objective: ${formData.objective}
      Platform: ${formData.platform}`
      
      const creatives = await generateAdCreatives(prompt)
      setAiResults(creatives)
    } catch (error) {
      console.error('Error generating creatives:', error)
      alert('Failed to generate creatives. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.name || !formData.budget) {
      alert('Please fill in all required fields')
      return
    }

    const newCampaign = {
      name: formData.name,
      platform: formData.platform,
      budget: parseInt(formData.budget),
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'draft',
      objective: formData.objective,
      targetAudience: formData.targetAudience,
      selectedCreative
    }

    addCampaign(newCampaign)
    navigate('/campaigns')
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Create New Campaign</h1>
        <p className="text-gray-600">Let AI help you create high-converting ad campaigns</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Campaign Info */}
        <div className="bg-surface rounded-lg shadow-card p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Campaign Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextInput
              label="Campaign Name *"
              placeholder="e.g., Summer Sale 2024"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
            />
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Platform *</label>
              <select
                value={formData.platform}
                onChange={(e) => handleInputChange('platform', e.target.value)}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
              >
                <option value="google">Google Ads</option>
                <option value="meta">Meta (Facebook/Instagram)</option>
                <option value="linkedin">LinkedIn</option>
                <option value="twitter">Twitter</option>
              </select>
            </div>
            
            <TextInput
              label="Budget (USD) *"
              placeholder="1000"
              type="number"
              value={formData.budget}
              onChange={(e) => handleInputChange('budget', e.target.value)}
            />
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Campaign Objective</label>
              <select
                value={formData.objective}
                onChange={(e) => handleInputChange('objective', e.target.value)}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
              >
                <option value="">Select objective</option>
                <option value="conversions">Conversions</option>
                <option value="traffic">Website Traffic</option>
                <option value="awareness">Brand Awareness</option>
                <option value="leads">Lead Generation</option>
              </select>
            </div>
          </div>
        </div>

        {/* AI Creative Generation */}
        <div className="bg-surface rounded-lg shadow-card p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">AI Creative Generation</h2>
          
          <div className="space-y-4">
            <TextInput
              label="Product/Service Description"
              placeholder="Describe what you're promoting..."
              value={formData.productDescription}
              onChange={(e) => handleInputChange('productDescription', e.target.value)}
            />
            
            <TextInput
              label="Target Audience"
              placeholder="e.g., Small business owners aged 25-45 interested in marketing automation"
              value={formData.targetAudience}
              onChange={(e) => handleInputChange('targetAudience', e.target.value)}
            />
            
            <Button
              type="button"
              onClick={generateCreatives}
              disabled={isGenerating}
              className="flex items-center space-x-2"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Generate AI Creatives</span>
                </>
              )}
            </Button>
          </div>

          {aiResults && (
            <div className="mt-6">
              <AIResultsDisplay
                results={aiResults}
                variant="creatives"
                onSelect={setSelectedCreative}
              />
            </div>
          )}
        </div>

        {/* Submit */}
        <div className="flex justify-end space-x-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate('/campaigns')}
          >
            Cancel
          </Button>
          <Button type="submit">
            Create Campaign
          </Button>
        </div>
      </form>
    </div>
  )
}

export default NewCampaign