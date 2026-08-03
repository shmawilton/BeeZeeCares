# Vercel Deployment Instructions for BeeZee Cares

## Overview
This guide explains how to deploy your BeeZee Cares website to Vercel with the new email functionality. The setup includes:
- Frontend: React/Vite application (already deployed)
- Backend: Serverless API functions for email sending

## Prerequisites
- Vercel account
- Git repository connected to Vercel
- Email SMTP credentials (Gmail, Outlook, or other provider)

## Step 1: Configure Environment Variables in Vercel

1. Go to your Vercel project dashboard (beezeecares.com)
2. Navigate to **Settings** → **Environment Variables**
3. Add the following environment variables:

### Required Email Configuration
```
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_TO=hello@beezeecares.com
```

### Optional (if using Groq API)
```
GROQ_API_KEY=your-groq-api-key
```

**Important Notes:**
- For Gmail: Use an App Password (not your regular password)
  - Go to Google Account → Security → 2-Step Verification → App Passwords
- For Outlook: Use your regular password or app-specific password
- `EMAIL_TO` is where contact form notifications will be sent

## Step 2: Deploy to Vercel

### Option A: Automatic Deployment (Git-based)
1. Commit your changes to git:
   ```bash
   git add .
   git commit -m "Add email functionality with serverless API"
   git push
   ```
2. Vercel will automatically detect the changes and redeploy
3. Monitor the deployment in your Vercel dashboard

### Option B: Manual Deployment via CLI
```bash
vercel --prod
```

## Step 3: Verify Deployment

1. Check the deployment logs in Vercel dashboard
2. Test the contact form at https://beezeecares.com/contact
3. Verify email is received at the configured `EMAIL_TO` address

## File Structure for Vercel

```
BeeZeeCares/
├── api/
│   └── index.js          # Serverless function entry point
├── server.js             # Express app with email logic
├── vercel.json           # Vercel configuration
├── package.json          # Dependencies
└── src/                  # React frontend
```

## How It Works

- **Frontend**: React app served from Vercel's CDN
- **Backend**: Serverless functions handle `/api/contact` requests
- **Email**: Nodemailer sends emails via SMTP when forms are submitted
- **No separate server needed**: Everything runs on Vercel's infrastructure

## Troubleshooting

### Email Not Sending
- Check environment variables are set correctly in Vercel
- Verify SMTP credentials are valid
- Check Vercel function logs for errors

### API Routes Not Working
- Ensure `vercel.json` has the correct rewrites configuration
- Check that `api/index.js` exports the serverless function
- Verify `serverless-http` is installed

### Build Errors
- Run `npm install` locally to ensure all dependencies are in `package.json`
- Check that Node.js version is compatible (Vercel uses Node.js 18.x by default)

## Local Development

To run locally with both frontend and backend:
```bash
npm run dev:all
```

This starts:
- Vite dev server (frontend)
- Express server (backend) on port 5000

## Production vs Development

- **Development**: Uses proxy in `vite.config.js` to forward `/api` requests to localhost:5000
- **Production**: Uses Vercel serverless functions to handle `/api` requests

## Security Notes

- Never commit `.env` file to git
- Use app-specific passwords for email services
- Consider adding rate limiting to prevent email abuse
- The current implementation stores emails in `mailing-list.json` - consider using a database for production

## Next Steps

1. Set up environment variables in Vercel
2. Deploy the changes
3. Test the contact form
4. Monitor email delivery
5. Consider adding:
   - Rate limiting
   - Email validation
   - Database integration for mailing list
   - Analytics for form submissions
