import { useState } from 'react'
import './App.css'

interface Store {
  name: string
  baseUrl: string
  type: 'instacart' | 'amazon'
}

const stores: Store[] = [
  { name: 'Amazon Fresh', baseUrl: 'https://www.amazon.com/s?k={item}&i=amazonfresh', type: 'amazon' },
  { name: 'Costco', baseUrl: 'https://www.instacart.com/store/costco', type: 'instacart' },
  { name: 'Walmart', baseUrl: 'https://www.instacart.com/store/walmart', type: 'instacart' },
  { name: 'ALDI', baseUrl: 'https://www.instacart.com/store/aldi', type: 'instacart' },
  { name: 'Kroger', baseUrl: 'https://www.instacart.com/store/kroger', type: 'instacart' },
  { name: 'Publix', baseUrl: 'https://www.instacart.com/store/publix', type: 'instacart' },
  { name: 'Safeway', baseUrl: 'https://www.instacart.com/store/safeway', type: 'instacart' },
  { name: 'Albertsons', baseUrl: 'https://www.instacart.com/store/albertsons', type: 'instacart' },
  { name: "Sam's Club", baseUrl: 'https://www.instacart.com/store/sams-club', type: 'instacart' },
  { name: 'Sprouts Farmers Market', baseUrl: 'https://www.instacart.com/store/sprouts', type: 'instacart' },
  { name: 'Food Lion', baseUrl: 'https://www.instacart.com/store/food-lion', type: 'instacart' },
  { name: 'H-E-B', baseUrl: 'https://www.instacart.com/store/h-e-b', type: 'instacart' },
  { name: 'Wegmans', baseUrl: 'https://www.instacart.com/store/wegmans', type: 'instacart' },
  { name: 'Market Basket', baseUrl: 'https://www.instacart.com/store/market-basket', type: 'instacart' },
]

function formatItemUrl(item: string, store: Store): string {
  const trimmedItem = item.trim()
  if (!trimmedItem) return ''
  
  const encodedItem = trimmedItem.replace(/\s+/g, '+')
  
  if (store.type === 'amazon') {
    const baseUrl = `https://www.amazon.com/s?k=${encodedItem}&i=amazonfresh`
    // Check if it's a single word (no spaces in original)
    const isSingleWord = !trimmedItem.includes(' ')
    if (isSingleWord) {
      return `${baseUrl}&rh=n%3A10329849011`
    }
    return baseUrl
  } else {
    // Instacart format
    return `${store.baseUrl}/s?k=${encodedItem}`
  }
}

const MAX_FREE_ITEMS = 5

function App() {
  const [selectedStore, setSelectedStore] = useState<Store | null>(null)
  const [groceryList, setGroceryList] = useState('')
  const [formattedLinks, setFormattedLinks] = useState<Array<{ item: string; url: string }>>([])
  const [failedIcons, setFailedIcons] = useState<Set<string>>(new Set())
  const [isProcessingImage, setIsProcessingImage] = useState(false)
  // TODO: Check subscription status from Polar.sh API or localStorage
  // For now, defaulting to false (free tier)
  const [isSubscribed] = useState(false)

  const handleStoreSelect = (storeName: string) => {
    const store = stores.find(s => s.name === storeName)
    setSelectedStore(store || null)
    setFormattedLinks([])
  }

  const countItems = (text: string): number => {
    return text
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0).length
  }

  const handleGroceryListChange = (value: string) => {
    if (isSubscribed) {
      // Unlimited for subscribers
      setGroceryList(value)
      return
    }

    // Count items (lines with content)
    const itemCount = countItems(value)
    
    if (itemCount <= MAX_FREE_ITEMS) {
      setGroceryList(value)
    } else {
      // Truncate to first 5 items
      const lines = value.split('\n')
      const validLines: string[] = []
      let count = 0
      
      for (const line of lines) {
        const trimmed = line.trim()
        if (trimmed.length > 0) {
          if (count < MAX_FREE_ITEMS) {
            validLines.push(line)
            count++
          } else {
            break
          }
        } else {
          validLines.push(line)
        }
      }
      
      setGroceryList(validLines.join('\n'))
    }
  }

  const handleFormat = () => {
    if (!selectedStore || !groceryList.trim()) {
      return
    }

    let items = groceryList
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0)
      .map(item => ({
        item,
        url: formatItemUrl(item, selectedStore)
      }))
      .filter(entry => entry.url)

    // Limit to 5 items for free users
    if (!isSubscribed && items.length > MAX_FREE_ITEMS) {
      items = items.slice(0, MAX_FREE_ITEMS)
    }

    setFormattedLinks(items)
    
    // Scroll to results after a brief delay to ensure DOM update
    setTimeout(() => {
      const resultsSection = document.getElementById('results-section')
      if (resultsSection) {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 100)
  }

  const processImageFile = async (file: File) => {
    if (!file) return

    setIsProcessingImage(true)
    
    try {
      // Convert image to base64
      const base64Image = await fileToBase64(file)
      
      // Call OpenAI Vision API
      const ingredients = await extractTextFromImage(base64Image)
      
      if (ingredients.length === 0) {
        alert('Could not extract any text from the image. Please try a clearer photo or enter items manually.')
        setIsProcessingImage(false)
        return
      }

      // Set ingredients in grocery list (one per line)
      const ingredientsText = ingredients.join('\n')
      handleGroceryListChange(ingredientsText)
      
      alert(`Extracted ${ingredients.length} items from the image! They've been added to your list.`)
    } catch (error) {
      console.error('Error processing image:', error)
      const errorMessage = error instanceof Error ? error.message : 'Failed to process image'
      alert(`Error: ${errorMessage}. Please try again or enter items manually.`)
    } finally {
      setIsProcessingImage(false)
    }
  }

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => {
        const result = reader.result as string
        // Remove data URL prefix if present
        const base64 = result.includes(',') ? result.split(',')[1] : result
        resolve(base64)
      }
      reader.onerror = reject
      reader.readAsDataURL(file)
    })
  }

  const extractTextFromImage = async (base64Image: string): Promise<string[]> => {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY
    
    if (!apiKey) {
      throw new Error('OpenAI API key not configured. Please set VITE_OPENAI_API_KEY in your .env file.')
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o', // Best model for vision/OCR tasks
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'Extract all grocery items or ingredients from this image. Return ONLY a list of items, one per line. Remove any measurements, quantities, or numbers. Just return the item names. For example, if you see "2 cups flour", just return "flour". If you see "1 lb ground beef", return "ground beef". Each item should be on its own line. Do not include any other text or explanations.'
              },
              {
                type: 'image_url',
                image_url: {
                  url: `data:image/jpeg;base64,${base64Image}`
                }
              }
            ]
          }
        ],
        max_tokens: 500,
        temperature: 0.1 // Low temperature for consistent extraction
      })
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Unknown error' }))
      throw new Error(error.error?.message || 'Failed to process image with OpenAI')
    }

    const data = await response.json()
    const content = data.choices[0]?.message?.content || ''
    
    if (!content) {
      throw new Error('No content extracted from image')
    }

    // Parse the response into an array of items
    const items = content
      .split('\n')
      .map((line: string) => line.trim())
      .filter((line: string) => {
        // Remove empty lines and common prefixes
        return line.length > 0 && 
               !line.match(/^(item|ingredient|grocery|list)/i) &&
               !line.match(/^[-•*]\s*/) // Remove bullet points
      })
      .map((line: string) => {
        // Clean up the line - remove leading dashes, numbers, etc.
        return line
          .replace(/^[-•*]\s*/, '') // Remove leading bullets
          .replace(/^\d+[.)]\s*/, '') // Remove numbered lists
          .replace(/^\d+\s*/, '') // Remove leading numbers
          .trim()
      })
      .filter((line: string) => line.length > 0)

    return items
  }

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      await processImageFile(file)
    }
  }

  const handleCameraCapture = () => {
    // Create a file input that opens camera
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.capture = 'environment' // Use back camera on mobile devices
    
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        await processImageFile(file)
      }
    }
    
    input.click()
  }


  const handleOpenAllLinks = () => {
    // Open all links in new tabs with a small delay to avoid popup blockers
    formattedLinks.forEach((entry, index) => {
      setTimeout(() => {
        window.open(entry.url, '_blank', 'noopener,noreferrer')
      }, index * 100) // 100ms delay between each tab to avoid popup blockers
    })
  }

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>🛒 List To Links</h1>
          <p className="subtitle">Transform your grocery list into clickable shopping links</p>
        </header>

        <div className="card">
          <div className="section">
            <label className="label">Select a Grocery Store</label>
            <select
              className="select"
              value={selectedStore?.name || ''}
              onChange={(e) => handleStoreSelect(e.target.value)}
            >
              <option value="">Choose a store...</option>
              {stores.map(store => (
                <option key={store.name} value={store.name}>
                  {store.name}
                </option>
              ))}
            </select>
          </div>

          {selectedStore && (
            <div className="section">
              <label className="label">Enter Your Grocery List</label>
              <p className="hint">Enter each item on a new line (one item per line), upload a photo, take a picture, or screenshot recipe ingredients</p>
              <textarea
                className="textarea"
                placeholder="Apples&#10;Bananas&#10;Bread&#10;Milk&#10;Ground beef"
                value={groceryList}
                onChange={(e) => handleGroceryListChange(e.target.value)}
                rows={8}
              />
              {!isSubscribed && (
                <div className="item-limit-notice">
                  <p className="limit-text">
                    {countItems(groceryList) >= MAX_FREE_ITEMS ? (
                      <>
                        <strong>Free limit reached:</strong> You've reached the {MAX_FREE_ITEMS}-item limit. 
                        <a href="/#pricing" className="upgrade-link"> Upgrade to unlock unlimited items →</a>
                      </>
                    ) : (
                      <>
                        <strong>Free plan:</strong> {countItems(groceryList)}/{MAX_FREE_ITEMS} items
                        <a href="/#pricing" className="upgrade-link"> Upgrade for unlimited →</a>
                      </>
                    )}
                  </p>
                </div>
              )}
              
              <div className="upload-section">
                <div className="upload-buttons">
                  <label className="upload-label">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="file-input"
                      disabled={isProcessingImage}
                    />
                    <span className="upload-button">
                      {isProcessingImage ? '⏳ Processing...' : '📁 Upload Photo'}
                    </span>
                  </label>
                  <button
                    type="button"
                    className="upload-button camera-button"
                    onClick={handleCameraCapture}
                    disabled={isProcessingImage}
                  >
                    {isProcessingImage ? '⏳ Processing...' : '📷 Take Photo'}
                  </button>
                </div>
              </div>

              <button
                className="button button-primary"
                onClick={handleFormat}
                disabled={!groceryList.trim()}
              >
                Format List
              </button>
            </div>
          )}

          {formattedLinks.length > 0 && (
            <div id="results-section" className="section results-section">
              <h2 className="results-title">
                Here's your grocery list in link formats for shopping at {selectedStore?.name}
              </h2>
              <button
                className="button button-open-all"
                onClick={handleOpenAllLinks}
              >
                Open all links in new tabs
              </button>
              <div className="links-container">
                {formattedLinks.map((entry, index) => (
                  <div key={index} className="link-item">
                    <a
                      href={entry.url}
                      onClick={(e) => {
                        e.preventDefault()
                        window.open(entry.url, '_blank', 'noopener,noreferrer')
                      }}
                      className="grocery-link"
                    >
                      {entry.item}
                    </a>
                  </div>
                ))}
              </div>
              <button
                className="button button-secondary"
                onClick={() => {
                  setFormattedLinks([])
                  setGroceryList('')
                }}
              >
                Clear & Start Over
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Scrolling Brand Footer */}
      <footer className="brand-footer">
        <div className="brand-footer-content">
          <div className="brand-scroll-container">
            <div className="brand-scroll">
              {/* Render stores twice for seamless loop */}
              {[...stores, ...stores].map((store, index) => {
                const iconFailed = failedIcons.has(store.name)
                // Get base filename without extension
                const baseName = store.name
                  .toLowerCase()
                  .replace(/'/g, '')
                  .replace(/\s+/g, '-')
                  .replace(/[^a-z0-9-]/g, '')
                // Try PNG first, then SVG
                const pngPath = `/store-icons/${baseName}.png`
                const svgPath = `/store-icons/${baseName}.svg`
                
                return (
                  <div key={`${store.name}-${index}`} className="brand-icon-wrapper">
                    {!iconFailed ? (
                      <img
                        src={pngPath}
                        alt={store.name}
                        className="brand-icon"
                        onError={(e) => {
                          // Try SVG if PNG fails
                          if (e.currentTarget.src.endsWith('.png')) {
                            e.currentTarget.src = svgPath
                            e.currentTarget.onerror = () => {
                              setFailedIcons(prev => new Set(prev).add(store.name))
                            }
                          } else {
                            setFailedIcons(prev => new Set(prev).add(store.name))
                          }
                        }}
                      />
                    ) : (
                      <span className="brand-icon-fallback">{store.name}</span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

