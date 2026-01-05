import './LandingPage.css'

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

function LandingPage() {
  // Polar.sh checkout links
  const POLAR_CHECKOUT_MONTHLY = import.meta.env.VITE_POLAR_CHECKOUT_MONTHLY || 'https://buy.polar.sh/polar_cl_bflStAKEMBvq8MjlwHqF9uErj3dcn0kI64UT526U2ru'
  const POLAR_CHECKOUT_YEARLY = import.meta.env.VITE_POLAR_CHECKOUT_YEARLY || 'https://buy.polar.sh/polar_cl_fMSVRAeO2wkY6tW3ejVBjiUIOAX1dnsPkdHf04AVNMr'

  const scrollToDemo = () => {
    // Redirect to the full app page instead of embedding
    window.location.href = '/?app=true'
  }

  const handlePolarCheckout = (plan: 'monthly' | 'yearly') => {
    const checkoutUrl = plan === 'monthly' ? POLAR_CHECKOUT_MONTHLY : POLAR_CHECKOUT_YEARLY
    
    // Redirect to Polar.sh checkout
    window.location.href = checkoutUrl
  }

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">🛒</span>
            <span className="logo-text">List<span>To</span>Links</span>
          </div>
          <nav className="nav">
            <a href="#how-it-works">How It Works</a>
            <a href="#pricing">Pricing</a>
            <button className="btn btn-primary btn-sm" onClick={scrollToDemo}>
              Try It Free
            </button>
          </nav>
        </div>
      </header>

      <main className="main">
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-content">
            <h1>
              Stop Searching.<br />
              <span className="text-gradient">Start Shopping.</span>
            </h1>
            <p className="hero-subtitle">
              Stop typing in every damn item. Turn your grocery list into clickable shopping links in seconds.
              Works with Instacart, Amazon Fresh, and 14+ stores.
            </p>
            <div className="hero-cta">
              <button className="btn btn-primary btn-lg" onClick={scrollToDemo}>
                Try It Free
              </button>
              <span className="hero-note">No sign-up required</span>
            </div>
            <div className="hero-stat">
              <span className="stat-number">10+</span>
              <span className="stat-label">minutes saved per order</span>
            </div>
          </div>
        </section>

        {/* Store Ribbon */}
        <section className="store-ribbon">
          <p className="ribbon-label">Works with your favorite stores</p>
          <div className="ribbon-track">
            <div className="ribbon-content">
              {[...stores, ...stores].map((store, index) => (
                <span key={index} className="store-badge">
                  {store.name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Old Way vs New Way */}
        <section className="comparison">
          <div className="comparison-content">
            <div className="comparison-card old-way">
              <div className="comparison-header">
                <span className="comparison-icon">😫</span>
                <h3>The Old Way</h3>
              </div>
              <ul className="comparison-list">
                <li>Open grocery delivery app</li>
                <li>Search for "milk"</li>
                <li>Add to cart</li>
                <li>Search for "eggs"</li>
                <li>Add to cart</li>
                <li>Repeat 20 more times...</li>
              </ul>
              <div className="comparison-time">
                <span className="time-value">15+ min</span>
                <span className="time-label">per order</span>
              </div>
            </div>

            <div className="comparison-divider">
              <span>VS</span>
            </div>

            <div className="comparison-card new-way">
              <div className="comparison-header">
                <span className="comparison-icon">🚀</span>
                <h3>The New Way</h3>
              </div>
              <ul className="comparison-list">
                <li>Paste or upload screenshot of your grocery list</li>
                <li>Click "Format List"</li>
                <li>Get links to search for each item instantly</li>
                <li>Done!</li>
              </ul>
              <div className="comparison-time">
                <span className="time-value highlight">30 sec</span>
                <span className="time-label">per order</span>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="benefits">
          <h2>Why You'll Love It</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <span className="benefit-icon">⚡</span>
              <h3>Instant Links</h3>
              <p>Paste your list, get clickable shopping links in seconds. No more searching item by item.</p>
            </div>
            <div className="benefit-card">
              <span className="benefit-icon">📷</span>
              <h3>Photo Import</h3>
              <p>Take a photo of any grocery list or recipe. We'll extract the items automatically.</p>
            </div>
            <div className="benefit-card">
              <span className="benefit-icon">🏪</span>
              <h3>14+ Stores</h3>
              <p>Works with Costco, Walmart, Kroger, Publix, and more via Instacart. Plus Amazon Fresh.</p>
            </div>
            <div className="benefit-card">
              <span className="benefit-icon">📱</span>
              <h3>Works Everywhere</h3>
              <p>Use it on your phone, tablet, or computer. No app to download.</p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="how-it-works">
          <h2>How It Works</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Choose Your Store</h3>
              <p>Select from 14+ supported stores including Costco, Walmart, Kroger, and more.</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Paste Your List</h3>
              <p>Type or paste your grocery items, one per line. Or upload a photo of your list.</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Get Your Links</h3>
              <p>Click "Format List" and get clickable links. Open them all at once or one by one.</p>
            </div>
          </div>
        </section>

        {/* Tool Section */}
        <section id="tool" className="tool-wrapper">
          <div className="tool-section">
            <div className="tool-header">
              <h2>Try It Now</h2>
              <p>Click the button below to launch the full tool</p>
            </div>

            <button className="btn btn-primary btn-block" onClick={scrollToDemo}>
              Launch The Tool →
            </button>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="pricing">
          <h2>Simple Pricing</h2>
          <p className="pricing-subtitle">Start free. Upgrade when you need more.</p>

          <div className="pricing-cards">
            <div className="pricing-card">
              <div className="pricing-header">
                <h3>Free</h3>
                <div className="price">
                  <span className="price-amount">$0</span>
                  <span className="price-period">forever</span>
                </div>
              </div>
              <ul className="pricing-features">
                <li>5 items per list</li>
                <li>All 14+ stores</li>
                <li>Text input</li>
                <li>Photo import</li>
              </ul>
              <button className="btn btn-secondary btn-block" onClick={scrollToDemo}>
                Get Started
              </button>
            </div>

            <div className="pricing-card featured">
              <div className="pricing-badge">Best Value</div>
              <div className="pricing-header">
                <h3>Unlimited</h3>
                <div className="price">
                  <span className="price-amount">$3</span>
                  <span className="price-period">/month</span>
                </div>
              </div>
              <ul className="pricing-features">
                <li>Unlimited items per list</li>
                <li>All 14+ stores</li>
                <li>Text input</li>
                <li>Photo import</li>
                <li>Priority support</li>
              </ul>
              <button 
                className="btn btn-primary btn-block"
                onClick={() => handlePolarCheckout('monthly')}
              >
                Subscribe Monthly
              </button>
              <a 
                href="#" 
                className="yearly-link"
                onClick={(e) => {
                  e.preventDefault()
                  handlePolarCheckout('yearly')
                }}
              >
                Or $30/year (save $6)
              </a>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="faq">
          <h2>Questions? We've Got Answers</h2>
          <div className="faq-list">
            <details className="faq-item">
              <summary>How does this work?</summary>
              <p>Simply paste your grocery list (one item per line) and select your store. We generate direct search links for each item. When you click a link, it opens the store's website with that item pre-searched, so you can quickly add it to your cart.</p>
            </details>

            <details className="faq-item">
              <summary>Which stores are supported?</summary>
              <p>We support Amazon Fresh directly, plus 14+ stores through Instacart including Costco, Walmart, ALDI, Kroger, Publix, Safeway, Albertsons, Sam's Club, Sprouts, Food Lion, H-E-B, Wegmans, and Market Basket.</p>
            </details>

            <details className="faq-item">
              <summary>Can I use photos of grocery lists?</summary>
              <p>Yes! You can upload a photo of a handwritten grocery list, a recipe, or a screenshot. Our AI will automatically extract the grocery items and add them to your list.</p>
            </details>

            <details className="faq-item">
              <summary>Is there a limit on the free version?</summary>
              <p>The free version lets you process up to 5 items per list. For unlimited items, you can upgrade to our paid plan for just $3/month or $30/year.</p>
            </details>

            <details className="faq-item">
              <summary>Do I need to create an account?</summary>
              <p>No account needed! Just paste your list and go. If you upgrade to unlimited, you'll manage your subscription through Polar, but the tool itself requires no login.</p>
            </details>
          </div>
        </section>

        {/* Final CTA */}
        <section className="final-cta">
          <h2>Ready to Save Time?</h2>
          <p>Stop searching for groceries one by one. Start shopping smarter.</p>
          <button className="btn btn-primary btn-lg" onClick={scrollToDemo}>
            Try It Free Now
          </button>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="logo-icon">🛒</span>
            <span>ListToLinks</span>
          </div>
          <p className="footer-tagline">Save time on every grocery order.</p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
