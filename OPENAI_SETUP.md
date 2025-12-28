# OpenAI API Setup for OCR/Image Processing

This guide explains how to set up OpenAI's Vision API for extracting text from grocery list images.

## Recommended Model: GPT-4o

**Best Choice: `gpt-4o`**
- Latest and most capable vision model
- Excellent at reading text in images (handwriting, printed, screenshots)
- Great at understanding context (grocery lists, recipes)
- Handles various image qualities well
- Good balance of accuracy and cost

**Alternative: `gpt-4-turbo`**
- Slightly cheaper option
- Still very capable for OCR tasks
- Good fallback if gpt-4o is unavailable

## Setup Instructions

### 1. Get Your OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new secret key
5. Copy the key (you won't be able to see it again!)

### 2. Add API Key to Environment Variables

Create a `.env` file in the root of your project:

```env
VITE_OPENAI_API_KEY=sk-your-api-key-here
```

**Important:** 
- Never commit your `.env` file to git
- The `.env` file is already in `.gitignore`
- For production (Netlify), add the environment variable in your deployment settings

### 3. Add to Netlify (for production)

1. Go to your Netlify site dashboard
2. Navigate to Site settings → Environment variables
3. Add a new variable:
   - Key: `VITE_OPENAI_API_KEY`
   - Value: Your OpenAI API key

### 4. Test the Integration

1. Start your dev server: `npm run dev`
2. Select a store
3. Upload a photo or take a picture of a grocery list
4. The system will extract items using GPT-4o

## How It Works

1. User uploads/takes a photo
2. Image is converted to base64
3. Sent to OpenAI GPT-4o with a prompt to extract grocery items
4. GPT-4o analyzes the image and returns a list of items
5. Items are cleaned and added to the grocery list
6. User can then format them into shopping links

## Cost Considerations

- GPT-4o pricing: ~$0.01 per image (varies by image size)
- Each image extraction counts as one API call
- Consider rate limiting for free users
- Monitor usage in OpenAI dashboard

## Security Notes

⚠️ **Important:** The API key is exposed in the frontend code (Vite environment variables are bundled). For production, consider:

1. **Option 1:** Use a backend proxy (recommended for production)
   - Create a simple API endpoint that calls OpenAI
   - Keep API key on server only
   - Frontend calls your API, not OpenAI directly

2. **Option 2:** Use OpenAI's usage limits
   - Set spending limits in OpenAI dashboard
   - Monitor usage regularly
   - Consider requiring authentication for API access

## Troubleshooting

**Error: "OpenAI API key not configured"**
- Check that `.env` file exists with `VITE_OPENAI_API_KEY`
- Restart dev server after adding env variable
- For production, verify Netlify env variable is set

**Error: "Failed to process image"**
- Check API key is valid
- Verify you have credits in OpenAI account
- Check image format is supported (JPEG, PNG, etc.)
- Try a clearer/higher quality image

**No items extracted:**
- Image might be too blurry
- Text might not be clear enough
- Try a different photo with better lighting

## API Prompt Details

The system uses this prompt to extract items:
- Asks GPT-4o to extract grocery items/ingredients
- Removes measurements and quantities
- Returns one item per line
- Filters out non-item text

You can customize the prompt in `extractTextFromImage()` function if needed.

