const express = require('express')
const cors = require('cors')
const nodemailer = require('nodemailer')
const dotenv = require('dotenv')
const fs = require('fs')
const path = require('path')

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
  if (!mailingList.includes(email)) {
    mailingList.push({
      email,
      addedAt: new Date().toISOString()
    })
    fs.writeFileSync(MAILING_LIST_FILE, JSON.stringify(mailingList, null, 2))
    return true
  }
  return false
}

// Nodemailer transporter setup
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: process.env.EMAIL_PORT || 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
})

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

    // Email to BeeZee Cares team
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO || process.env.EMAIL_USER, // Send to the configured recipient
      subject: `New Contact Form Submission - ${reason}`,
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 650px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 8px 24px rgba(0,0,0,0.12);">
          
          <!-- Header with Logo -->
          <div style="background: linear-gradient(135deg, #8b5cf6 0%, #10b981 100%); padding: 30px; text-align: center; position: relative;">
            <img src="cid:logo" alt="BeeZee Cares Logo" style="width: 80px; height: 80px; border-radius: 50%; border: 4px solid white; box-shadow: 0 4px 12px rgba(0,0,0,0.15); margin-bottom: 15px;">
            <h1 style="color: white; margin: 0; font-size: 32px; font-weight: 700; text-shadow: 0 2px 4px rgba(0,0,0,0.1);">New Contact Form Submission</h1>
            <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 16px;">A new inquiry has been received from your website</p>
          </div>
          
          <div style="padding: 35px;">
            <!-- Contact Information Card -->
            <div style="background: linear-gradient(145deg, #f8f9ff 0%, #f0fdf4 100%); padding: 25px; border-radius: 12px; margin-bottom: 25px; border-left: 5px solid #8b5cf6; box-shadow: 0 4px 12px rgba(139, 92, 246, 0.1);">
              <h2 style="color: #8b5cf6; margin-top: 0; margin-bottom: 20px; font-size: 22px; font-weight: 600;">Contact Information</h2>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 12px 15px; font-weight: 600; color: #6b7280; width: 160px; background: rgba(139, 92, 246, 0.05); border-radius: 6px;">Name:</td>
                  <td style="padding: 12px 15px; color: #4b5563; font-weight: 500;">${name}</td>
                </tr>
                <tr style="background: rgba(16, 185, 129, 0.03);">
                  <td style="padding: 12px 15px; font-weight: 600; color: #6b7280; background: rgba(139, 92, 246, 0.05); border-radius: 6px;">Email:</td>
                  <td style="padding: 12px 15px; color: #4b5563; font-weight: 500;">${email}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 15px; font-weight: 600; color: #6b7280; background: rgba(139, 92, 246, 0.05); border-radius: 6px;">Phone:</td>
                  <td style="padding: 12px 15px; color: #4b5563; font-weight: 500;">${phone || 'Not provided'}</td>
                </tr>
                <tr style="background: rgba(16, 185, 129, 0.03);">
                  <td style="padding: 12px 15px; font-weight: 600; color: #6b7280; background: rgba(139, 92, 246, 0.05); border-radius: 6px;">Reason:</td>
                  <td style="padding: 12px 15px; color: #4b5563; font-weight: 500;">${reason}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 15px; font-weight: 600; color: #6b7280; background: rgba(139, 92, 246, 0.05); border-radius: 6px;">Preferred Contact:</td>
                  <td style="padding: 12px 15px; color: #4b5563; font-weight: 500;">${preferredContact || 'Not specified'}</td>
                </tr>
              </table>
            </div>
            
            <!-- Message Card -->
            <div style="background: white; padding: 25px; border-radius: 12px; margin-bottom: 25px; border: 2px solid #e0e7ff; box-shadow: 0 4px 12px rgba(0,0,0,0.08);">
              <h2 style="color: #10b981; margin-top: 0; margin-bottom: 15px; font-size: 22px; font-weight: 600;">Message</h2>
              <div style="background: #f0fdf4; padding: 20px; border-radius: 8px; border-left: 4px solid #10b981;">
                <p style="color: #4b5563; line-height: 1.8; font-size: 16px; margin: 0; white-space: pre-wrap;">${message}</p>
              </div>
            </div>
            
            <!-- Footer -->
            <div style="background: linear-gradient(135deg, #8b5cf6 0%, #10b981 100%); color: white; padding: 20px; border-radius: 8px; text-align: center;">
              <p style="margin: 0; font-size: 15px; font-weight: 500;">This message was sent from the BeeZee Cares website contact form</p>
              <p style="margin: 8px 0 0 0; font-size: 13px; opacity: 0.9;">Submitted on: ${new Date().toLocaleString()}</p>
            </div>
          </div>
          
          <!-- Bottom Logo -->
          <div style="background: #f8f9ff; padding: 20px; text-align: center; border-top: 1px solid #e0e7ff;">
            <img src="cid:logo" alt="BeeZee Cares Logo" style="width: 50px; height: 50px; border-radius: 50%; border: 3px solid #8b5cf6;">
            <p style="margin: 10px 0 0 0; color: #6b7280; font-size: 14px; font-weight: 600;">BeeZee Cares Inc.</p>
          </div>
        </div>
      `,
      attachments: [
        {
          filename: 'logo.png',
          path: path.join(__dirname, 'public', 'Details', 'Copy of Logo.png'),
          cid: 'logo'
        }
      ]
    }

    // Send email
    await transporter.sendMail(mailOptions)

    // Confirmation email to user
    const confirmationMailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Thank you for contacting BeeZee Cares',
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 650px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 8px 24px rgba(0,0,0,0.12);">
          
          <!-- Header with Logo -->
          <div style="background: linear-gradient(135deg, #8b5cf6 0%, #10b981 100%); padding: 30px; text-align: center; position: relative;">
            <img src="cid:logo" alt="BeeZee Cares Logo" style="width: 80px; height: 80px; border-radius: 50%; border: 4px solid white; box-shadow: 0 4px 12px rgba(0,0,0,0.15); margin-bottom: 15px;">
            <h1 style="color: white; margin: 0; font-size: 32px; font-weight: 700; text-shadow: 0 2px 4px rgba(0,0,0,0.1);">Thank You for Contacting Us!</h1>
            <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 16px;">We've received your message and will be in touch soon</p>
          </div>
          
          <div style="padding: 35px;">
            <p style="color: #4b5563; font-size: 17px; line-height: 1.8; margin-bottom: 15px;">Dear <strong>${name}</strong>,</p>
            <p style="color: #4b5563; font-size: 17px; line-height: 1.8; margin-bottom: 25px;">We have received your message and will get back to you within 2-3 business days.</p>
            
            <!-- Your Message Card -->
            <div style="background: linear-gradient(145deg, #f8f9ff 0%, #f0fdf4 100%); padding: 25px; border-radius: 12px; margin-bottom: 25px; border-left: 5px solid #10b981; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.1);">
              <h2 style="color: #10b981; margin-top: 0; margin-bottom: 15px; font-size: 22px; font-weight: 600;">Your Message</h2>
              <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #10b981;">
                <p style="color: #4b5563; line-height: 1.8; font-size: 16px; margin: 0; white-space: pre-wrap;">${message}</p>
              </div>
            </div>
            
            <!-- Urgent Contact Card -->
            <div style="background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%); padding: 20px; border-radius: 12px; margin-bottom: 25px; border: 2px solid #10b981;">
              <p style="color: #059669; margin: 0; font-weight: 700; font-size: 18px;">Need to reach us urgently?</p>
              <p style="color: #4b5563; margin: 10px 0 0 0; font-size: 16px;">Call us at: <strong style="color: #10b981; font-size: 18px;">(443) 630-1593</strong></p>
            </div>
            
            <p style="color: #4b5563; font-size: 17px; line-height: 1.8; margin-bottom: 10px;">Best regards,</p>
            <p style="color: #8b5cf6; font-size: 20px; font-weight: 700; margin-bottom: 25px;">BeeZee Cares Team</p>
            
            <!-- Mailing List Notice -->
            <div style="background: linear-gradient(135deg, #8b5cf6 0%, #10b981 100%); color: white; padding: 20px; border-radius: 8px; text-align: center;">
              <p style="margin: 0; font-size: 15px; font-weight: 500;">You have been added to our mailing list</p>
              <p style="margin: 8px 0 0 0; font-size: 13px; opacity: 0.9;">You can unsubscribe at any time</p>
            </div>
          </div>
          
          <!-- Bottom Logo -->
          <div style="background: #f8f9ff; padding: 20px; text-align: center; border-top: 1px solid #e0e7ff;">
            <img src="cid:logo" alt="BeeZee Cares Logo" style="width: 50px; height: 50px; border-radius: 50%; border: 3px solid #8b5cf6;">
            <p style="margin: 10px 0 0 0; color: #6b7280; font-size: 14px; font-weight: 600;">BeeZee Cares Inc.</p>
            <p style="margin: 5px 0 0 0; color: #6b7280; font-size: 12px;">Empowering individuals, strengthening families, building inclusive communities</p>
          </div>
        </div>
      `,
      attachments: [
        {
          filename: 'logo.png',
          path: path.join(__dirname, 'public', 'Details', 'Copy of Logo.png'),
          cid: 'logo'
        }
      ]
    }

    await transporter.sendMail(confirmationMailOptions)

    res.json({ success: true, message: 'Message sent successfully' })
  } catch (error) {
    console.error('Error sending email:', error)
    res.status(500).json({ error: 'Failed to send message' })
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
