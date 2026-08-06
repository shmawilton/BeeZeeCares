const nodemailer = require('nodemailer')

module.exports = async (req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { name, email, phone, reason, message, preferredContact } = req.body

    // Validate required fields
    if (!name || !email || !reason || !message) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    // Send email notification
    if (process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.EMAIL_HOST,
          port: parseInt(process.env.EMAIL_PORT) || 587,
          secure: false,
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
          },
          // Add timeout settings
          connectionTimeout: 5000,
          greetingTimeout: 5000,
          socketTimeout: 5000
        })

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
                    <h2 style="color: #333; margin: 0 0 15px 0; font-size: 22px;">New Contact Form Submission</h2>
                    <p style="color: #666; margin: 0; font-size: 14px;">You have received a new inquiry through the website contact form.</p>
                  </div>

                  <!-- Contact Details Grid -->
                  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px;">
                    <div style="background-color: #fafafa; padding: 15px; border-radius: 8px; border: 1px solid #e0e0e0;">
                      <div style="color: #999; font-size: 12px; margin-bottom: 4px;">Name</div>
                      <div style="color: #333; font-weight: 600; font-size: 15px;">${name}</div>
                    </div>
                    
                    <div style="background-color: #fafafa; padding: 15px; border-radius: 8px; border: 1px solid #e0e0e0;">
                      <div style="color: #999; font-size: 12px; margin-bottom: 4px;">Email</div>
                      <div style="color: #333; font-weight: 600; font-size: 15px;">${email}</div>
                    </div>
                    
                    <div style="background-color: #fafafa; padding: 15px; border-radius: 8px; border: 1px solid #e0e0e0;">
                      <div style="color: #999; font-size: 12px; margin-bottom: 4px;">Phone</div>
                      <div style="color: #333; font-weight: 600; font-size: 15px;">${phone || 'Not provided'}</div>
                    </div>
                    
                    <div style="background-color: #fafafa; padding: 15px; border-radius: 8px; border: 1px solid #e0e0e0;">
                      <div style="color: #999; font-size: 12px; margin-bottom: 4px;">Reason</div>
                      <div style="color: #333; font-weight: 600; font-size: 15px;">${reason}</div>
                    </div>
                  </div>

                  <!-- Preferred Contact -->
                  <div style="background-color: #fafafa; padding: 15px; border-radius: 8px; border: 1px solid #e0e0e0; margin-bottom: 30px;">
                    <div style="color: #999; font-size: 12px; margin-bottom: 4px;">Preferred Contact Method</div>
                    <div style="color: #333; font-weight: 600; font-size: 15px;">${preferredContact || 'Not specified'}</div>
                  </div>

                  <!-- Message Section -->
                  <div style="margin-bottom: 30px;">
                    <h3 style="color: #333; margin: 0 0 15px 0; font-size: 18px;">Message</h3>
                    <div style="background-color: #f8f9ff; padding: 20px; border-radius: 8px; border-left: 4px solid #764ba2; color: #333; line-height: 1.6; font-size: 15px;">
                      ${message}
                    </div>
                  </div>

                  <!-- CTA Button -->
                  <div style="text-align: center; margin-bottom: 30px;">
                    <a href="mailto:${email}" style="display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; padding: 15px 40px; text-decoration: none; border-radius: 50px; font-weight: 600; font-size: 16px; box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);">
                      Reply to ${name}
                    </a>
                  </div>
                </div>

                <!-- Footer -->
                <div style="background-color: #f8f9ff; padding: 30px; border-top: 1px solid #e0e0e0;">
                  <div style="text-align: center; margin-bottom: 20px;">
                    <h4 style="color: #333; margin: 0 0 15px 0; font-size: 16px;">Contact Information</h4>
                    <div style="color: #666; font-size: 14px; line-height: 2;">
                      <div>(443) 630-1593</div>
                      <div>hello@beezeecares.com</div>
                      <div>www.beezeecares.com</div>
                    </div>
                  </div>

                  <!-- Social Media Links -->
                  <div style="text-align: center; margin-bottom: 20px;">
                    <h4 style="color: #333; margin: 0 0 15px 0; font-size: 16px;">Follow Us</h4>
                    <div style="display: flex; justify-content: center; gap: 15px;">
                      <a href="https://www.facebook.com/share/1DMjwtwf7n/?mibextid=wwXIfr" target="_blank" style="display: inline-block; width: 45px; height: 45px; background-color: #1877f2; color: #ffffff; border-radius: 50%; text-decoration: none; line-height: 45px; text-align: center; font-weight: bold;">f</a>
                      <a href="https://www.instagram.com/beezeecares" target="_blank" style="display: inline-block; width: 45px; height: 45px; background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%); color: #ffffff; border-radius: 50%; text-decoration: none; line-height: 45px; text-align: center; font-weight: bold;">ig</a>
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
      } catch (emailError) {
        console.error('Email sending failed:', emailError.message)
        // Continue even if email fails
      }
    }

    return res.status(200).json({ success: true, message: 'Message received. We will be in touch soon.' })
  } catch (error) {
    console.error('Error processing contact form:', error)
    return res.status(500).json({ error: 'Failed to process message' })
  }
}
