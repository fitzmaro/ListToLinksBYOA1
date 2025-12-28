import { useState } from 'react'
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
  const [failedIcons, setFailedIcons] = useState<Set<string>>(new Set())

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
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">🛒 List To Links</div>
          <div className="nav-links">
            <a href="#how-it-works">How It Works</a>
            <a href="#benefits">Benefits</a>
            <button className="nav-cta" onClick={scrollToDemo}>Try It Free</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-heading">
            Stop Typing Your Grocery List Item by Item
          </h1>
          <p className="hero-subheading">
            Copy, paste, or snap a photo. Get instant clickable shopping links for <strong>any store on Instacart, Walmart, or Amazon Fresh</strong>. 
            Save 10+ minutes every grocery run.
          </p>
          <button className="hero-cta" onClick={scrollToDemo}>
            Transform My List Now →
          </button>
          
          {/* Social Proof */}
          <div className="social-proof">
            <div className="proof-item">⚡ Works in 3 seconds</div>
            <div className="proof-item">📱 Mobile-friendly</div>
            <div className="proof-item">🆓 100% Free</div>
          </div>
        </div>

        {/* Demo Video Placeholder */}
        <div className="hero-demo">
          <div className="demo-video">
            <div className="play-button" onClick={scrollToDemo}>▶</div>
            <p className="demo-text">Watch how it works (30 sec)</p>
          </div>
        </div>
      </section>

      {/* Scrolling Brand Ribbon */}
      <section className="brand-ribbon-section">
        <div className="brand-ribbon-header">
          <p className="ribbon-text">Works with <strong>any store on Instacart, Walmart, or Amazon Fresh</strong></p>
        </div>
        <div className="brand-ribbon-content">
          <div className="brand-scroll-container">
            <div className="brand-scroll">
              {[...stores, ...stores].map((store, index) => {
                const iconFailed = failedIcons.has(store.name)
                const baseName = store.name
                  .toLowerCase()
                  .replace(/'/g, '')
                  .replace(/\s+/g, '-')
                  .replace(/[^a-z0-9-]/g, '')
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
      </section>

      {/* Old Way vs New Way */}
      <section className="comparison-section">
        <h2 className="section-heading">There's a Better Way to Shop Online</h2>
        <div className="comparison-grid">
          <div className="comparison-card old-way">
            <div className="comparison-icon">😫</div>
            <h3>The Old Way</h3>
            <p className="comparison-subheading">Wasting precious time</p>
            <ul className="comparison-list">
              <li>Type each item manually</li>
              <li>Search for every single product</li>
              <li>Takes 10-15 minutes per order</li>
            </ul>
          </div>
          <div className="comparison-card new-way">
            <div className="comparison-icon">✨</div>
            <h3>The New Way</h3>
            <p className="comparison-subheading">Done in seconds</p>
            <ul className="comparison-list">
              <li>Copy/paste your entire list</li>
              <li>Instant clickable links</li>
              <li>Done in under 30 seconds</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section" id="benefits">
        <h2 className="section-heading">Why People Love This</h2>
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">⚡</div>
            <h3>Lightning Fast</h3>
            <p>Turn your grocery list into shopping links in seconds. No more typing item by item.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">📸</div>
            <h3>Screenshot & Go</h3>
            <p>Snap a photo of your handwritten list or screenshot recipe ingredients. We'll extract everything automatically.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🏪</div>
            <h3>Works Everywhere</h3>
            <p><strong>Any store on Instacart, Walmart, or Amazon Fresh.</strong> That's thousands of stores at your fingertips.</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works-section" id="how-it-works">
        <h2 className="section-heading">3 Simple Steps</h2>
        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">1</div>
            <h3>Choose Your Store</h3>
            <p>Pick <strong>any store on Instacart, Walmart, or Amazon Fresh</strong> - that's thousands of grocery stores nationwide.</p>
          </div>
          <div className="step-card">
            <div className="step-number">2</div>
            <h3>Add Your List</h3>
            <p>Copy/paste from Notes, upload a screenshot, snap a photo, or screenshot recipe ingredients.</p>
          </div>
          <div className="step-card">
            <div className="step-number">3</div>
            <h3>Click & Shop</h3>
            <p>Get instant clickable links. Open all at once or click individually. Start shopping!</p>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="demo-section" id="demo-section">
        <div className="demo-container">
          <h2 className="section-heading">Try It Right Now</h2>
          <p className="demo-subtitle">See the magic happen in real-time</p>
          
          <button className="demo-cta" onClick={scrollToDemo}>
            Launch The Tool →
          </button>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section" id="pricing">
        <h2 className="section-heading">Simple Pricing</h2>
        <p className="pricing-subtitle">Choose the plan that works for you</p>
        <div className="pricing-grid">
          <div className="pricing-card">
            <div className="pricing-header">
              <h3 className="pricing-name">Monthly</h3>
              <div className="pricing-price">
                <span className="price-amount">$3</span>
                <span className="price-period">/month</span>
              </div>
            </div>
            <ul className="pricing-features">
              <li>✓ Unlimited grocery list conversions</li>
              <li>✓ All store integrations</li>
              <li>✓ Photo & screenshot uploads</li>
              <li>✓ Priority support</li>
            </ul>
            <button 
              className="pricing-cta"
              onClick={() => handlePolarCheckout('monthly')}
            >
              Start Monthly Plan
            </button>
          </div>

          <div className="pricing-card featured">
            <div className="pricing-badge">Best Value</div>
            <div className="pricing-header">
              <h3 className="pricing-name">Yearly</h3>
              <div className="pricing-price">
                <span className="price-amount">$30</span>
                <span className="price-period">/year</span>
              </div>
              <p className="pricing-savings">Save $6 per year</p>
            </div>
            <ul className="pricing-features">
              <li>✓ Unlimited grocery list conversions</li>
              <li>✓ All store integrations</li>
              <li>✓ Photo & screenshot uploads</li>
              <li>✓ Priority support</li>
              <li>✓ Early access to new features</li>
            </ul>
            <button 
              className="pricing-cta featured-cta"
              onClick={() => handlePolarCheckout('yearly')}
            >
              Start Yearly Plan
            </button>
          </div>
        </div>
        <p className="pricing-note">All plans include a 7-day free trial. Cancel anytime.</p>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <h2 className="section-heading">Common Questions</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h3>How much does it cost?</h3>
            <p>Just $3/month or $30/year. We offer a 7-day free trial so you can try it risk-free. Cancel anytime.</p>
          </div>
          <div className="faq-item">
            <h3>Which stores work with this?</h3>
            <p><strong>Any store on Instacart, Walmart, or Amazon Fresh.</strong> That includes Costco, Kroger, Publix, Safeway, ALDI, Wegmans, and thousands more - basically every major grocery store in America.</p>
          </div>
          <div className="faq-item">
            <h3>Can I upload photos or screenshots?</h3>
            <p>Absolutely! Upload screenshots of recipe ingredients, photos of handwritten grocery lists, or take a picture directly from your phone. Our AI will extract all the items automatically.</p>
          </div>
          <div className="faq-item">
            <h3>Does it work on mobile?</h3>
            <p>Yes! Works perfectly on iPhone, Android, tablets, and desktop.</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta-section">
        <h2 className="cta-heading">Ready to Save Time on Every Grocery Run?</h2>
        <p className="cta-subheading">Join thousands who've stopped typing their grocery lists manually</p>
        <button className="final-cta-button" onClick={scrollToDemo}>
          Get Started Free →
        </button>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p className="footer-text">© 2024 List To Links. Made with ❤️ for busy people.</p>
          <div className="footer-links">
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage

