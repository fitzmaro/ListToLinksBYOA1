import { useEffect, useState } from 'react'
import './SuccessPage.css'

function SuccessPage() {
  const [checkoutId, setCheckoutId] = useState<string | null>(null)
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')

  useEffect(() => {
    // Get checkout_id from URL parameters
    const params = new URLSearchParams(window.location.search)
    const id = params.get('checkout_id')
    setCheckoutId(id)
    
    if (id) {
      // Here you would typically verify the checkout with Polar.sh API
      // For now, we'll just show success
      setStatus('success')
      
      // Optional: Store checkout_id in localStorage or send to your backend
      // localStorage.setItem('polar_checkout_id', id)
    } else {
      setStatus('error')
    }
  }, [])


  return (
    <div className="success-page">
      <div className="success-container">
        {status === 'loading' && (
          <>
            <div className="success-icon loading">⏳</div>
            <h1>Processing your subscription...</h1>
            <p>Please wait while we confirm your payment.</p>
          </>
        )}

        {status === 'success' && (
          <>
            <div className="success-icon">✅</div>
            <h1>Welcome to List To Links!</h1>
            <p className="success-message">
              Your subscription is now active. You can start using all premium features right away.
            </p>
            {checkoutId && (
              <div className="checkout-info">
                <p className="checkout-id">Checkout ID: <code>{checkoutId}</code></p>
              </div>
            )}
            <div className="success-actions">
              <a href="/?app=true" className="success-button">
                Start Using List To Links →
              </a>
              <a href="/" className="success-link">
                Back to Home
              </a>
            </div>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="success-icon error">❌</div>
            <h1>Something went wrong</h1>
            <p>We couldn't process your subscription. Please contact support if you were charged.</p>
            <div className="success-actions">
              <a href="/#pricing" className="success-button">
                Try Again
              </a>
              <a href="/" className="success-link">
                Back to Home
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default SuccessPage

