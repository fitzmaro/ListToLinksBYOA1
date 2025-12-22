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

function App() {
  const [selectedStore, setSelectedStore] = useState<Store | null>(null)
  const [groceryList, setGroceryList] = useState('')
  const [formattedLinks, setFormattedLinks] = useState<Array<{ item: string; url: string }>>([])
  const [failedIcons, setFailedIcons] = useState<Set<string>>(new Set())

  const handleStoreSelect = (storeName: string) => {
    const store = stores.find(s => s.name === storeName)
    setSelectedStore(store || null)
    setFormattedLinks([])
  }

  const handleFormat = () => {
    if (!selectedStore || !groceryList.trim()) {
      return
    }

    const items = groceryList
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0)
      .map(item => ({
        item,
        url: formatItemUrl(item, selectedStore)
      }))
      .filter(entry => entry.url)

    setFormattedLinks(items)
  }

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // For now, we'll just show a message that OCR would go here
    // In a real implementation, you'd use a service like Tesseract.js or an API
    alert('Image upload detected. OCR functionality would extract text from the image here. For now, please paste your grocery list as text.')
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
              <p className="hint">Enter each item on a new line, or upload a screenshot</p>
              <textarea
                className="textarea"
                placeholder="Apples&#10;Bananas&#10;Bread&#10;Milk"
                value={groceryList}
                onChange={(e) => setGroceryList(e.target.value)}
                rows={8}
              />
              
              <div className="upload-section">
                <label className="upload-label">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="file-input"
                  />
                  <span className="upload-button">📷 Upload Screenshot</span>
                </label>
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
            <div className="section results-section">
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

