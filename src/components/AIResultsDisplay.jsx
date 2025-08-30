import React, { useState } from 'react'
import { Copy, Check, Sparkles } from 'lucide-react'
import Button from './Button'

const AIResultsDisplay = ({ 
  results, 
  variant = 'creatives', 
  onSelect,
  className 
}) => {
  const [copiedIndex, setCopiedIndex] = useState(null)

  const handleCopy = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedIndex(index)
      setTimeout(() => setCopiedIndex(null), 2000)
    } catch (err) {
      console.error('Failed to copy text:', err)
    }
  }

  if (variant === 'creatives') {
    return (
      <div className={`space-y-4 ${className}`}>
        <div className="flex items-center space-x-2 mb-4">
          <Sparkles className="h-5 w-5 text-accent" />
          <h3 className="text-lg font-semibold text-gray-900">AI Generated Ad Creatives</h3>
        </div>
        
        <div className="grid gap-4">
          {results?.map((result, index) => (
            <div key={index} className="bg-surface rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <span className="text-sm font-medium text-gray-500">Variation {index + 1}</span>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleCopy(result.headline + '\n' + result.bodyText, index)}
                    className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {copiedIndex === index ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
              
              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-1">Headline</h4>
                  <p className="text-gray-900 font-semibold">{result.headline}</p>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-1">Body Text</h4>
                  <p className="text-gray-800">{result.bodyText}</p>
                </div>
                
                {result.imagePrompt && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-1">Image Prompt</h4>
                    <p className="text-gray-600 text-sm italic">{result.imagePrompt}</p>
                  </div>
                )}
              </div>
              
              {onSelect && (
                <div className="mt-4">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => onSelect(result)}
                  >
                    Use This Creative
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (variant === 'insights') {
    return (
      <div className={`space-y-4 ${className}`}>
        <div className="flex items-center space-x-2 mb-4">
          <Sparkles className="h-5 w-5 text-accent" />
          <h3 className="text-lg font-semibold text-gray-900">AI Insights & Recommendations</h3>
        </div>
        
        <div className="space-y-3">
          {results?.map((insight, index) => (
            <div key={index} className="bg-surface rounded-lg border border-gray-200 p-4">
              <div className="flex items-start space-x-3">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  insight.priority === 'high' ? 'bg-red-500' :
                  insight.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                }`} />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{insight.title}</h4>
                  <p className="text-gray-600 mt-1">{insight.description}</p>
                  {insight.recommendation && (
                    <div className="mt-2 p-3 bg-blue-50 rounded-md">
                      <p className="text-sm text-blue-800">
                        <strong>Recommendation:</strong> {insight.recommendation}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return null
}

export default AIResultsDisplay