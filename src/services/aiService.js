import OpenAI from 'openai'

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

// Mock responses for demo purposes (when API key is not available)
const mockAdCreatives = [
  {
    headline: "Transform Your Business Today - 50% Off Limited Time!",
    bodyText: "Join thousands of successful entrepreneurs who've already discovered the secret to rapid growth. Our proven system delivers results in just 30 days. Don't wait - this exclusive offer ends soon!",
    imagePrompt: "Professional business team celebrating success, modern office setting, bright and energetic atmosphere"
  },
  {
    headline: "Ready to 10X Your Revenue? Start Here.",
    bodyText: "Stop struggling with outdated strategies. Our AI-powered solution has helped over 10,000 businesses double their profits. Get started with our risk-free trial today.",
    imagePrompt: "Upward trending graph with money symbols, clean modern design, green and blue color scheme"
  },
  {
    headline: "The #1 Secret Top Performers Don't Want You to Know",
    bodyText: "What if we told you there's a simple method that could revolutionize your results? Industry leaders have been using this approach for years. Now it's your turn.",
    imagePrompt: "Confident business person pointing at viewer, professional headshot, inspiring and trustworthy"
  }
]

const mockInsights = [
  {
    title: "Audience Segment Performance Gap",
    description: "Your 25-34 age group is converting 40% better than other segments but only receiving 20% of your budget.",
    recommendation: "Increase budget allocation to the 25-34 demographic by 25% and reduce spend on underperforming segments.",
    priority: "high"
  },
  {
    title: "Creative Fatigue Detected",
    description: "Your current ad creative has been running for 3 weeks and showing declining CTR (-15% this week).",
    recommendation: "Test 2-3 new creative variations focusing on different value propositions to combat ad fatigue.",
    priority: "medium"
  },
  {
    title: "Optimal Bidding Opportunity",
    description: "Competition for your target keywords is 30% lower on weekends, presenting a cost-saving opportunity.",
    recommendation: "Implement day-parting strategy to increase bids by 20% on weekends while maintaining overall budget.",
    priority: "medium"
  }
]

export const generateAdCreatives = async (prompt) => {
  try {
    // Check if we have a real API key
    if (!import.meta.env.VITE_OPENAI_API_KEY || import.meta.env.VITE_OPENAI_API_KEY === 'demo-key') {
      // Return mock data for demo
      return mockAdCreatives
    }

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an expert ad copywriter specializing in high-converting Facebook and Google ads. Generate 3 different ad variations with headlines, body text, and image prompts."
        },
        {
          role: "user",
          content: `Generate 3 ad creative variations for: ${prompt}. 

          For each variation, provide:
          1. A compelling headline (under 40 characters)
          2. Body text (under 125 characters for Facebook primary text)
          3. An image prompt for AI image generation

          Focus on different angles: emotional appeal, logical benefits, and social proof. Format as JSON array with objects containing 'headline', 'bodyText', and 'imagePrompt' fields.`
        }
      ],
      temperature: 0.8,
      max_tokens: 1000
    })

    const response = completion.choices[0].message.content
    
    try {
      return JSON.parse(response)
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError)
      return mockAdCreatives
    }
  } catch (error) {
    console.error('Error generating ad creatives:', error)
    return mockAdCreatives
  }
}

export const generateInsights = async (campaignData) => {
  try {
    // Check if we have a real API key
    if (!import.meta.env.VITE_OPENAI_API_KEY || import.meta.env.VITE_OPENAI_API_KEY === 'demo-key') {
      // Return mock data for demo
      return mockInsights
    }

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an expert digital marketing analyst. Analyze campaign performance data and provide actionable insights and recommendations."
        },
        {
          role: "user",
          content: `Analyze this campaign data and provide 3-5 key insights with recommendations: ${JSON.stringify(campaignData)}

          For each insight, provide:
          1. Title (clear and specific)
          2. Description (what the data shows)
          3. Recommendation (specific action to take)
          4. Priority (high/medium/low)

          Format as JSON array with objects containing 'title', 'description', 'recommendation', and 'priority' fields.`
        }
      ],
      temperature: 0.3,
      max_tokens: 800
    })

    const response = completion.choices[0].message.content
    
    try {
      return JSON.parse(response)
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError)
      return mockInsights
    }
  } catch (error) {
    console.error('Error generating insights:', error)
    return mockInsights
  }
}