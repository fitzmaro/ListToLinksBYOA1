# Polar.sh Integration Setup Guide

This guide will help you set up Polar.sh for subscription payments on List To Links.

## Step 1: Create Products in Polar.sh

You need to create two subscription products in your Polar.sh dashboard:

### Monthly Product ($3/month)
1. In your Polar.sh dashboard, go to **Products**
2. Click **"Create Product"**
3. Set up:
   - **Name**: Monthly Plan
   - **Price**: $3.00
   - **Billing Period**: Monthly
   - **Description**: Unlimited grocery list conversions
4. Save the product

### Yearly Product ($30/year)
1. Create another product
2. Set up:
   - **Name**: Yearly Plan
   - **Price**: $30.00
   - **Billing Period**: Yearly
   - **Description**: Unlimited grocery list conversions (Save $6/year)
3. Save the product

## Step 2: Get Checkout Links

For each product:

1. Go to the product page in your Polar.sh dashboard
2. Find the **"Checkout Link"** section
3. Copy the full checkout URL (it will look like: `https://polar.sh/your-org/checkout/...`)
4. Save these links - you'll need them in the next step

## Step 3: Configure Environment Variables

Create a `.env` file in the root of your project:

```env
VITE_POLAR_CHECKOUT_MONTHLY=https://polar.sh/your-org/checkout/monthly-product-id
VITE_POLAR_CHECKOUT_YEARLY=https://polar.sh/your-org/checkout/yearly-product-id
```

**OR** you can directly update the checkout links in `src/LandingPage.tsx`:

```typescript
const POLAR_CHECKOUT_MONTHLY = 'https://polar.sh/your-org/checkout/monthly-product-id'
const POLAR_CHECKOUT_YEARLY = 'https://polar.sh/your-org/checkout/yearly-product-id'
```

## Step 4: Test the Integration

1. Start your dev server: `npm run dev`
2. Navigate to the pricing section
3. Click on either pricing plan
4. You should be redirected to Polar.sh checkout page

## How It Works

When users click a pricing button:
- They're redirected to Polar.sh checkout page
- After payment, Polar.sh handles the subscription
- You can configure a success URL in Polar.sh to redirect users back to your app
- Check Polar.sh dashboard for subscription management

## Setting Up Success URL (Optional)

In your Polar.sh product settings, you can configure a success URL:
- Go to your product → Settings
- Set **Success URL** to: `https://yourdomain.com/success?checkout_id={CHECKOUT_ID}`
- This will redirect users back to your site after successful payment

## Next Steps

1. Set up webhooks in Polar.sh to handle subscription events (for backend integration)
2. Implement user authentication to check subscription status
3. Add subscription checks to your app to restrict features for non-subscribers
4. Test the full checkout flow with a test payment

## Resources

- [Polar.sh Documentation](https://docs.polar.sh)
- [Polar.sh API Reference](https://api.polar.sh/docs)

