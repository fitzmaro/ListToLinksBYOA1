# Product Requirements Document: List To Links

**Version:** 1.0  
**Date:** January 2025  
**Status:** In Development

---

## 1. Executive Summary

**List To Links** is a web application that transforms grocery lists into clickable shopping links for online grocery delivery platforms. Users can input their grocery lists via text, photos, or screenshots, and instantly receive formatted links that take them directly to product pages on Instacart, Walmart, and Amazon Fresh.

### Key Value Proposition
- **Save Time:** Eliminate manual item-by-item searching (saves 10+ minutes per grocery order)
- **Universal Compatibility:** Works with any store on Instacart, Walmart, or Amazon Fresh
- **Multiple Input Methods:** Text, photos, screenshots, or camera capture
- **Instant Results:** Get clickable shopping links in seconds

---

## 2. Problem Statement

### Current Pain Points
1. **Time-Consuming Process:** Users spend 10-15 minutes manually searching for each grocery item on delivery platforms
2. **Repetitive Work:** Typing and searching the same items repeatedly for every order
3. **Friction in Workflow:** Breaking flow to search for items interrupts meal planning and shopping
4. **Recipe Integration:** No easy way to convert recipe ingredients into shopping links

### Market Opportunity
- Online grocery delivery market is growing rapidly
- Users want faster, more efficient shopping experiences
- TikTok and social media users value quick, time-saving tools
- Recipe-to-shopping conversion is an underserved use case

---

## 3. Target Users

### Primary Personas

**1. Busy Professionals**
- Age: 25-45
- Values time-saving solutions
- Uses online grocery delivery regularly
- Tech-savvy, mobile-first

**2. Recipe Enthusiasts**
- Age: 30-50
- Cooks from recipes frequently
- Wants to quickly shop for recipe ingredients
- Uses multiple recipe sources (websites, apps)

**3. Families with Kids**
- Age: 30-45
- Shops for groceries weekly or more
- Needs to shop efficiently
- Uses mobile devices for shopping

**4. Social Media Users (TikTok)**
- Age: 18-35
- Discovers tools through social media
- Values quick, shareable solutions
- Mobile-native users

---

## 4. Product Goals

### Business Goals
- **Monetization:** $3/month or $30/year subscription model via Polar.sh
- **User Acquisition:** Target TikTok audience for viral growth
- **Retention:** Provide enough value in free tier to convert to paid
- **Scale:** Support thousands of concurrent users

### User Goals
- Save 10+ minutes per grocery order
- Convert recipes to shopping lists effortlessly
- Access from any device (mobile, tablet, desktop)
- Support for all major grocery stores

---

## 5. Features & Requirements

### 5.1 Core Features

#### 5.1.1 Store Selection
**Priority:** P0 (Must Have)

- **Requirement:** Users can select from any store on Instacart, Walmart, or Amazon Fresh
- **Implementation:** Dropdown menu with store selection
- **Acceptance Criteria:**
  - All 14+ supported stores visible in dropdown
  - Selection persists during session
  - Clear indication of selected store

#### 5.1.2 Text Input
**Priority:** P0 (Must Have)

- **Requirement:** Users can paste or type grocery items (one per line)
- **Implementation:** Textarea with line-by-line parsing
- **Acceptance Criteria:**
  - Accepts multi-line text input
  - Each line treated as separate item
  - Handles empty lines gracefully

#### 5.1.3 Link Formatting
**Priority:** P0 (Must Have)

- **Requirement:** Convert grocery items to clickable shopping links
- **Implementation:** 
  - Instacart format: `https://www.instacart.com/store/{store}/s?k={item}`
  - Amazon Fresh format: `https://www.amazon.com/s?k={item}&i=amazonfresh`
- **Acceptance Criteria:**
  - All items converted to valid URLs
  - Links open in new tabs
  - "Open all links" functionality works

#### 5.1.4 Image Upload
**Priority:** P1 (Should Have)

- **Requirement:** Users can upload photos of grocery lists or recipe screenshots
- **Implementation:** File input with image acceptance
- **Acceptance Criteria:**
  - Accepts common image formats (JPEG, PNG, WebP)
  - Processes images via OpenAI GPT-4o OCR
  - Extracts items and populates textarea

#### 5.1.5 Camera Capture
**Priority:** P1 (Should Have)

- **Requirement:** Users can take photos directly from device camera
- **Implementation:** File input with `capture="environment"` attribute
- **Acceptance Criteria:**
  - Opens camera on mobile devices
  - Works on desktop (falls back to file picker)
  - Processes captured images same as uploads

### 5.2 Monetization Features

#### 5.2.1 Free Tier
**Priority:** P0 (Must Have)

- **Requirement:** Limit free users to 5 items per list
- **Implementation:** 
  - Count items by lines (one item per line)
  - Enforce limit in textarea input
  - Show upgrade prompt when limit reached
- **Acceptance Criteria:**
  - Cannot input more than 5 items
  - Clear indication of item count (X/5)
  - Upgrade link visible

#### 5.2.2 Subscription Integration
**Priority:** P0 (Must Have)

- **Requirement:** Integrate Polar.sh for subscription payments
- **Pricing:**
  - Monthly: $3/month
  - Yearly: $30/year (save $6)
- **Implementation:**
  - Checkout links redirect to Polar.sh
  - Success page after payment
  - Subscription status checking (future)
- **Acceptance Criteria:**
  - Pricing buttons redirect to Polar.sh
  - Payment flow completes successfully
  - Users can return to app after payment

### 5.3 User Experience Features

#### 5.3.1 Auto-Scroll to Results
**Priority:** P1 (Should Have)

- **Requirement:** Automatically scroll to formatted links after clicking "Format List"
- **Implementation:** Smooth scroll to results section
- **Acceptance Criteria:**
  - Scroll happens after links are generated
  - Smooth animation
  - Results section visible in viewport

#### 5.3.2 Responsive Design
**Priority:** P0 (Must Have)

- **Requirement:** Works seamlessly on mobile, tablet, and desktop
- **Implementation:** Responsive CSS with mobile-first approach
- **Acceptance Criteria:**
  - All features accessible on mobile
  - Touch-friendly buttons
  - Readable text on all screen sizes

### 5.4 Landing Page Features

#### 5.4.1 Conversion-Optimized Design
**Priority:** P0 (Must Have)

- **Requirement:** High-converting landing page following best practices
- **Sections:**
  - Hero with clear value prop
  - Scrolling brand ribbon (social proof)
  - Old Way vs New Way comparison
  - Benefits section
  - How it works (3 steps)
  - Pricing section
  - FAQ section
  - Final CTA
- **Acceptance Criteria:**
  - Clear call-to-action buttons
  - Compelling copy focused on time-saving
  - Visual hierarchy matches GradientLab design style

---

## 6. User Flows

### 6.1 Primary Flow: Text Input
1. User lands on landing page
2. Clicks "Try It Now" or "Launch The Tool"
3. Selects grocery store from dropdown
4. Pastes or types grocery list (one item per line)
5. Clicks "Format List"
6. Page auto-scrolls to results
7. User clicks individual links or "Open all links"
8. Shopping links open in new tabs

### 6.2 Secondary Flow: Photo Upload
1. User selects store
2. Clicks "Upload Photo" or "Take Photo"
3. Selects/takes image of grocery list or recipe
4. System processes image with GPT-4o OCR
5. Extracted items populate textarea
6. User clicks "Format List"
7. Results displayed and auto-scroll occurs

### 6.3 Subscription Flow
1. User reaches 5-item limit or clicks pricing
2. Redirected to pricing section
3. Selects Monthly or Yearly plan
4. Redirected to Polar.sh checkout
5. Completes payment
6. Redirected to success page
7. Returns to app with unlimited access

---

## 7. Technical Requirements

### 7.1 Technology Stack
- **Frontend:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** CSS (GradientLab-inspired design)
- **OCR:** OpenAI GPT-4o Vision API
- **Payments:** Polar.sh
- **Hosting:** Netlify

### 7.2 API Integrations

#### OpenAI API
- **Model:** GPT-4o
- **Endpoint:** `/v1/chat/completions`
- **Use Case:** Extract text from images
- **Cost:** ~$0.01 per image
- **Rate Limiting:** Consider for free tier

#### Polar.sh
- **Integration:** Checkout links
- **Products:** Monthly ($3) and Yearly ($30)
- **Success URL:** `/success?checkout_id={CHECKOUT_ID}`

### 7.3 Performance Requirements
- **Page Load:** < 2 seconds
- **Image Processing:** < 5 seconds
- **Link Formatting:** Instant (< 100ms)
- **Mobile Performance:** 60fps animations

### 7.4 Browser Support
- **Modern Browsers:** Chrome, Firefox, Safari, Edge (latest 2 versions)
- **Mobile:** iOS Safari, Chrome Mobile
- **Features Required:** ES6+, File API, Camera API

---

## 8. Success Metrics

### 8.1 Key Performance Indicators (KPIs)

#### Acquisition Metrics
- **Monthly Active Users (MAU)**
- **Sign-ups per day**
- **Traffic sources (TikTok, organic, etc.)**

#### Engagement Metrics
- **Lists formatted per user**
- **Items processed per session**
- **Image uploads vs text input ratio**
- **Return user rate**

#### Conversion Metrics
- **Free-to-paid conversion rate** (Target: 2-5%)
- **Monthly Recurring Revenue (MRR)**
- **Customer Lifetime Value (LTV)**

#### Product Metrics
- **Time saved per user** (Target: 10+ minutes)
- **Error rate** (OCR failures, link formatting issues)
- **Support tickets per 1000 users**

### 8.2 Success Criteria
- **Month 1:** 1,000 MAU, 20 paid subscribers
- **Month 3:** 5,000 MAU, 100 paid subscribers
- **Month 6:** 10,000 MAU, 300 paid subscribers

---

## 9. Future Enhancements

### Phase 2 Features
- **Recipe URL Integration:** Direct recipe URL parsing (currently removed, may revisit)
- **Shopping List Templates:** Save and reuse common lists
- **Multi-Store Comparison:** Compare prices across stores
- **Browser Extension:** One-click formatting from any website

### Phase 3 Features
- **Mobile App:** Native iOS/Android apps
- **Social Sharing:** Share formatted lists with family
- **Meal Planning Integration:** Connect with meal planning apps
- **Inventory Tracking:** Track what you already have at home

---

## 10. Risks & Mitigations

### Technical Risks
- **OpenAI API Costs:** Risk of high costs with viral growth
  - *Mitigation:* Rate limiting for free users, usage monitoring
- **OCR Accuracy:** May not extract items correctly
  - *Mitigation:* Clear error messages, manual fallback option
- **CORS Issues:** Recipe URL scraping may fail
  - *Mitigation:* Removed feature, use screenshots instead

### Business Risks
- **Low Conversion Rate:** Free users may not convert
  - *Mitigation:* Optimize pricing, add more value to paid tier
- **Competition:** Similar tools may emerge
  - *Mitigation:* Focus on user experience and speed
- **Store API Changes:** Instacart/Walmart/Amazon may change URL formats
  - *Mitigation:* Monitor and update URL patterns regularly

---

## 11. Out of Scope (v1.0)

- Recipe URL parsing (removed, use screenshots)
- User accounts/login
- Saved lists/history
- Price comparison
- Browser extension
- Mobile apps
- Multi-language support
- Store inventory checking

---

## 12. Dependencies

### External Services
- OpenAI API (required for OCR)
- Polar.sh (required for payments)
- Netlify (hosting)

### Internal Dependencies
- Store icon assets (PNG files)
- Environment variables configuration
- Domain name (if custom)

---

## 13. Launch Checklist

### Pre-Launch
- [x] Core functionality implemented
- [x] OCR integration complete
- [x] Pricing integration complete
- [x] Landing page optimized
- [ ] OpenAI API key configured in production
- [ ] Polar.sh products created
- [ ] Store icons added
- [ ] Error handling tested
- [ ] Mobile responsiveness verified
- [ ] Performance optimized

### Post-Launch
- [ ] Monitor error rates
- [ ] Track conversion metrics
- [ ] Gather user feedback
- [ ] Iterate on pricing/features
- [ ] Marketing campaign (TikTok)

---

## 14. Appendix

### Store Support
- Amazon Fresh
- Costco (via Instacart)
- Walmart (via Instacart)
- ALDI (via Instacart)
- Kroger (via Instacart)
- Publix (via Instacart)
- Safeway (via Instacart)
- Albertsons (via Instacart)
- Sam's Club (via Instacart)
- Sprouts Farmers Market (via Instacart)
- Food Lion (via Instacart)
- H-E-B (via Instacart)
- Wegmans (via Instacart)
- Market Basket (via Instacart)

### URL Format Examples
- **Instacart:** `https://www.instacart.com/store/{store}/s?k={item}`
- **Amazon Fresh:** `https://www.amazon.com/s?k={item}&i=amazonfresh`
- **Amazon Fresh (single word):** Adds `&rh=n%3A10329849011`

---

**Document Owner:** Product Team  
**Last Updated:** January 2025  
**Next Review:** February 2025

