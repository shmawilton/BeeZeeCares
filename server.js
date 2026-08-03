const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const fs = require('fs')
const path = require('path')
const nodemailer = require('nodemailer')

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Mailing list storage (simple JSON file for now)
const MAILING_LIST_FILE = path.join(__dirname, 'mailing-list.json')

// Initialize mailing list file if it doesn't exist
if (!fs.existsSync(MAILING_LIST_FILE)) {
  fs.writeFileSync(MAILING_LIST_FILE, JSON.stringify([], null, 2))
}

// Read mailing list
const getMailingList = () => {
  try {
    const data = fs.readFileSync(MAILING_LIST_FILE, 'utf8')
    return JSON.parse(data)
  } catch (error) {
    return []
  }
}

// Add email to mailing list
const addToMailingList = (email) => {
  const mailingList = getMailingList()
  if (!mailingList.some((entry) => entry.email === email)) {
    mailingList.push({
      email,
      addedAt: new Date().toISOString()
    })
    fs.writeFileSync(MAILING_LIST_FILE, JSON.stringify(mailingList, null, 2))
    return true
  }
  return false
}

// Email transporter configuration
const createTransporter = () => {
  if (!process.env.EMAIL_HOST || !process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.warn('SMTP credentials not configured. Email sending will be skipped.')
    return null
  }

  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  })
}

// Contact form submission endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, reason, message, preferredContact } = req.body

    // Validate required fields
    if (!name || !email || !reason || !message) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    // Add email to mailing list
    addToMailingList(email)

    // Send email notification
    const transporter = createTransporter()
    if (transporter) {
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_TO,
        subject: `New Contact Form Submission: ${reason}`,
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>New Contact Form Submission</title>
          </head>
          <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f4;">
            <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
              
              <!-- Header with Gradient and SVG Logo -->
              <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 30px; text-align: center;">
                <svg width="80" height="80" viewBox="0 0 80 80" style="margin-bottom: 15px;">
                  <circle cx="40" cy="40" r="38" fill="#FFD700" stroke="#FFA500" stroke-width="2"/>
                  <ellipse cx="40" cy="35" rx="20" ry="15" fill="#FFA500"/>
                  <circle cx="32" cy="32" r="4" fill="#333"/>
                  <circle cx="48" cy="32" r="4" fill="#333"/>
                  <ellipse cx="40" cy="40" rx="8" ry="5" fill="#FF6B6B"/>
                  <path d="M25 50 Q40 60 55 50" stroke="#333" stroke-width="2" fill="none"/>
                  <line x1="15" y1="35" x2="5" y2="30" stroke="#FFA500" stroke-width="3"/>
                  <line x1="15" y1="45" x2="5" y2="50" stroke="#FFA500" stroke-width="3"/>
                  <line x1="65" y1="35" x2="75" y2="30" stroke="#FFA500" stroke-width="3"/>
                  <line x1="65" y1="45" x2="75" y2="50" stroke="#FFA500" stroke-width="3"/>
                </svg>
                <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 600;">BeeZee Cares Inc.</h1>
                <p style="color: #e0e0e0; margin: 10px 0 0 0; font-size: 14px;">Supporting independence, strengthening families, and building inclusive communities</p>
              </div>

              <!-- Content -->
              <div style="padding: 40px 30px;">
                <div style="background-color: #f8f9ff; border-left: 4px solid #667eea; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
                  <h2 style="color: #333; margin: 0 0 15px 0; font-size: 22px; display: flex; align-items: center;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#667eea" stroke-width="2" style="margin-right: 10px;">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                    New Contact Form Submission
                  </h2>
                  <p style="color: #666; margin: 0; font-size: 14px;">You have received a new inquiry through the website contact form.</p>
                </div>

                <!-- Contact Details Grid -->
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px;">
                  <div style="background-color: #fafafa; padding: 15px; border-radius: 8px; border: 1px solid #e0e0e0;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#667eea" stroke-width="2" style="margin-bottom: 8px;">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                    <div style="color: #999; font-size: 12px; margin-bottom: 4px;">Name</div>
                    <div style="color: #333; font-weight: 600; font-size: 15px;">${name}</div>
                  </div>
                  
                  <div style="background-color: #fafafa; padding: 15px; border-radius: 8px; border: 1px solid #e0e0e0;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#667eea" stroke-width="2" style="margin-bottom: 8px;">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                    <div style="color: #999; font-size: 12px; margin-bottom: 4px;">Email</div>
                    <div style="color: #333; font-weight: 600; font-size: 15px;">${email}</div>
                  </div>
                  
                  <div style="background-color: #fafafa; padding: 15px; border-radius: 8px; border: 1px solid #e0e0e0;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#667eea" stroke-width="2" style="margin-bottom: 8px;">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                    <div style="color: #999; font-size: 12px; margin-bottom: 4px;">Phone</div>
                    <div style="color: #333; font-weight: 600; font-size: 15px;">${phone || 'Not provided'}</div>
                  </div>
                  
                  <div style="background-color: #fafafa; padding: 15px; border-radius: 8px; border: 1px solid #e0e0e0;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#667eea" stroke-width="2" style="margin-bottom: 8px;">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                      <line x1="16" y1="13" x2="8" y2="13"/>
                      <line x1="16" y1="17" x2="8" y2="17"/>
                      <polyline points="10 9 9 9 8 9"/>
                    </svg>
                    <div style="color: #999; font-size: 12px; margin-bottom: 4px;">Reason</div>
                    <div style="color: #333; font-weight: 600; font-size: 15px;">${reason}</div>
                  </div>
                </div>

                <!-- Preferred Contact -->
                <div style="background-color: #fafafa; padding: 15px; border-radius: 8px; border: 1px solid #e0e0e0; margin-bottom: 30px;">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#667eea" stroke-width="2" style="margin-bottom: 8px;">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                  <div style="color: #999; font-size: 12px; margin-bottom: 4px;">Preferred Contact Method</div>
                  <div style="color: #333; font-weight: 600; font-size: 15px;">${preferredContact || 'Not specified'}</div>
                </div>

                <!-- Message Section -->
                <div style="margin-bottom: 30px;">
                  <h3 style="color: #333; margin: 0 0 15px 0; font-size: 18px; display: flex; align-items: center;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#764ba2" stroke-width="2" style="margin-right: 10px;">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                    </svg>
                    Message
                  </h3>
                  <div style="background-color: #f8f9ff; padding: 20px; border-radius: 8px; border-left: 4px solid #764ba2; color: #333; line-height: 1.6; font-size: 15px;">
                    ${message}
                  </div>
                </div>

                <!-- CTA Button -->
                <div style="text-align: center; margin-bottom: 30px;">
                  <a href="mailto:${email}" style="display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; padding: 15px 40px; text-decoration: none; border-radius: 50px; font-weight: 600; font-size: 16px; box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align: middle; margin-right: 8px;">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                    Reply to ${name}
                  </a>
                </div>
              </div>

              <!-- Footer -->
              <div style="background-color: #f8f9ff; padding: 30px; border-top: 1px solid #e0e0e0;">
                <div style="text-align: center; margin-bottom: 20px;">
                  <h4 style="color: #333; margin: 0 0 15px 0; font-size: 16px;">Contact Information</h4>
                  <div style="color: #666; font-size: 14px; line-height: 2;">
                    <div style="display: flex; align-items: center; justify-content: center; gap: 8px;">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#667eea" stroke-width="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                      </svg>
                      (443) 630-1593
                    </div>
                    <div style="display: flex; align-items: center; justify-content: center; gap: 8px;">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#667eea" stroke-width="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                      hello@beezeecares.com
                    </div>
                    <div style="display: flex; align-items: center; justify-content: center; gap: 8px;">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#667eea" stroke-width="2">
                        <circle cx="12" cy="12" r="10"/>
                        <line x1="2" y1="12" x2="22" y2="12"/>
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                      </svg>
                      www.beezeecares.com
                    </div>
                  </div>
                </div>

                <!-- Social Media Links -->
                <div style="text-align: center; margin-bottom: 20px;">
                  <h4 style="color: #333; margin: 0 0 15px 0; font-size: 16px;">Follow Us</h4>
                  <div style="display: flex; justify-content: center; gap: 15px;">
                    <a href="https://www.facebook.com/share/1DMjwtwf7n/?mibextid=wwXIfr" target="_blank" style="display: inline-flex; align-items: center; justify-content: center; width: 45px; height: 45px; background-color: #1877f2; color: #ffffff; border-radius: 50%; text-decoration: none; transition: transform 0.3s;">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                      </svg>
                    </a>
                    <a href="https://www.instagram.com/beezeecares" target="_blank" style="display: inline-flex; align-items: center; justify-content: center; width: 45px; height: 45px; background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%); color: #ffffff; border-radius: 50%; text-decoration: none; transition: transform 0.3s;">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                      </svg>
                    </a>
                  </div>
                </div>

                <div style="text-align: center; color: #999; font-size: 12px; line-height: 1.6;">
                  <p style="margin: 0 0 10px 0;">Serving Maryland communities</p>
                  <p style="margin: 0;">&copy; 2026 BeeZee Cares Inc. All Rights Reserved.</p>
                </div>
              </div>
            </div>
          </body>
          </html>
        `
      }

      await transporter.sendMail(mailOptions)
      console.log('Email notification sent successfully')
    }

    res.json({ success: true, message: 'Message received. We will be in touch soon.' })
  } catch (error) {
    console.error('Error processing contact form:', error)
    res.status(500).json({ error: 'Failed to process message' })
  }
})

// Get mailing list (admin only - you should add authentication)
app.get('/api/mailing-list', (req, res) => {
  const mailingList = getMailingList()
  res.json(mailingList)
})

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' })
})

// Export for Vercel serverless functions
module.exports = app

// Start a local dev server only when this file is run directly
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}
