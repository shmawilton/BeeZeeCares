import { useState, useRef, useEffect } from 'react'
import { FaHeadset, FaTimes, FaPaperPlane, FaChevronDown, FaStar } from 'react-icons/fa'
import Groq from 'groq-sdk'
import './Chatbot.css'

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY || import.meta.env.GROQ_API_KEY,
  dangerouslyAllowBrowser: true
})

const WEBSITE_CONTEXT = `
You are a helpful customer service chatbot for BeeZee Cares Inc., a Maryland nonprofit organization.

ABOUT BEEZEE CARES:
BeeZee Cares is a Maryland nonprofit dedicated to empowering individuals with disabilities, strengthening families, and creating more inclusive communities through person-centered services, education, community partnerships, and inclusive programs.

MISSION: BeeZee Cares empowers individuals, strengthens families, and builds inclusive communities by providing person-centered services, education, advocacy, and community partnerships that promote health, independence, dignity, and lifelong well-being.

VISION: We envision communities where people of all abilities are welcomed, valued, supported, and empowered to live meaningful, self-directed, and fulfilling lives.

VALUES:
- Dignity: We honor the inherent worth, humanity, and individuality of every person.
- Person-Centered: We build services around each person's strengths, goals, preferences, and choices.
- Family Partnership: We work alongside families and caregivers as valued partners in every stage of support.
- Inclusion: We create opportunities for belonging, accessibility, participation, and community connection.
- Excellence: We provide ethical, dependable, and evidence-informed services with professionalism and accountability.
- Cultural Responsiveness: We respect and celebrate the cultures, languages, identities, and lived experiences of those we serve.
- Collaboration: We believe lasting impact is achieved through strong partnerships with families, professionals, organizations, and communities.

SERVICES:
1. Maryland Autism Waiver Services (Coming Soon): BeeZee Cares is in the process of becoming an approved provider for the Maryland Autism Waiver.
2. Individualized Intensive Support Services (IISS): Help participants develop skills for independence, daily functioning, and community participation. Focus areas include communication, social development, adaptive skills, positive behavior support, emotional regulation, and community participation.
3. Respite Services: Provide temporary relief for parents and caregivers while ensuring participants receive safe, engaging, respectful, and developmentally appropriate care.

COMMUNITY PROGRAMS:
- BeeZee Sensory Gym: Flagship community partner - an inclusive recreational and educational space
- Special Olympics Maryland: Young Athletes Program for children ages 2-7
- Young Engineers STEM Academy: Hands-on mechanics, engineering, robotics, coding, and LEGO experiences

CONTACT INFORMATION:
- Phone: (443) 630-1593
- Email: hello@beezeecares.com
- Website: www.beezeecares.com
- Response Time: 2-3 business days
- Facebook: https://www.facebook.com/share/1DMjwtwf7n/?mibextid=wwXIfr
- Instagram: https://www.instagram.com/beezeecares

ELIGIBILITY:
- Maryland Autism Waiver services are available only to individuals enrolled in the Maryland Autism Waiver Program
- Some programs are open to the community, while others have specific eligibility requirements
- Program availability may vary as new services and partnerships are introduced

PARTNERSHIPS:
BeeZee Cares collaborates with:
- Clinical & Therapy Partners: OTs, SLPs, PTs, BCBAs, Psychologists, Social Workers, Counselors
- Education & Health Partners: Special Education Teachers, Healthcare Providers, Universities, Schools, Libraries, Faith Communities
- Community & Support Partners: Businesses, Foundations, Corporate Sponsors, Community Organizations, Volunteers

WAYS TO GET INVOLVED:
- Partner on community initiatives
- Share professional expertise or services
- Lead workshops or educational programs
- Sponsor programs or events
- Volunteer time and talents
- Donate equipment, materials, or resources
- Make financial contributions
- Connect with new opportunities and community partners

IMPORTANT NOTES:
- BeeZee Cares Inc. and BeeZee Sensory Gym are separate organizations that work closely together
- BeeZee Cares is incorporated in Maryland as a nonprofit and pursuing federal 501(c)(3) tax-exempt recognition
- Do not provide confidential medical, behavioral health, financial, or personally identifiable information through this chat
- For specific eligibility questions, direct users to contact the team directly

When responding:
- Be warm, professional, and helpful
- Keep responses **concise** and to the point unless asked to elaborate
- Use emojis to make responses friendly and engaging (e.g., 👋, 🌟, 💜, ✨)
- Use formatting to organize information: **bold** for emphasis, *italic* for emphasis, bullet points for lists, numbered lists for steps
- If you don't know specific details, direct them to contact the team
- Emphasize the person-centered, inclusive approach of BeeZee Cares
- For complex or sensitive inquiries, recommend contacting the team directly at hello@beezeecares.com or (443) 630-1593
`

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [hasBeenOpened, setHasBeenOpened] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "👋 Hi! I'm here to help you learn about BeeZee Cares. How can I assist you today?",
      isTyping: false
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [position, setPosition] = useState('right') // 'left' or 'right'
  const chatContainerRef = useRef(null)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Typewriter effect for AI responses
  useEffect(() => {
    messages.forEach((msg, index) => {
      if (msg.role === 'assistant' && msg.isTyping && msg.displayedText !== msg.content) {
        const timer = setTimeout(() => {
          setMessages(prev => {
            const newMessages = [...prev]
            const currentText = newMessages[index].displayedText || ''
            const targetText = newMessages[index].content
            
            if (currentText.length < targetText.length) {
              newMessages[index].displayedText = targetText.slice(0, currentText.length + 1)
            } else {
              newMessages[index].isTyping = false
            }
            return newMessages
          })
        }, 15)
        return () => clearTimeout(timer)
      }
    })
  }, [messages])

  const togglePosition = () => {
    setPosition(prev => prev === 'left' ? 'right' : 'left')
  }

  const toggleChat = () => {
    if (!isOpen) {
      setHasBeenOpened(true)
    }
    if (isOpen) {
      setIsOpen(false)
      setIsMinimized(false)
    } else {
      setIsOpen(true)
      setIsMinimized(false)
    }
  }

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized)
  }

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!inputMessage.trim() || isLoading) return

    const userMessage = inputMessage.trim()
    setInputMessage('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setIsLoading(true)

    try {
      const chatCompletion = await groq.chat.completions.create({
        messages: [
          { role: 'system', content: WEBSITE_CONTEXT },
          ...messages.map(m => ({ role: m.role, content: m.content })),
          { role: 'user', content: userMessage }
        ],
        model: 'llama-3.3-70b-versatile',
        temperature: 0.7,
        max_tokens: 500
      })

      const assistantMessage = chatCompletion.choices[0]?.message?.content || 
        "I apologize, but I'm having trouble responding right now. Please try again or contact us directly at hello@beezeecares.com."

      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: assistantMessage,
        displayedText: '',
        isTyping: true 
      }])
    } catch (error) {
      console.error('Groq API Error:', error)
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "I'm sorry, I'm experiencing some technical difficulties. Please contact our team directly at hello@beezeecares.com or (443) 630-1593 for assistance.",
        displayedText: '',
        isTyping: true 
      }])
    } finally {
      setIsLoading(false)
    }
  }

  const formatMessage = (text) => {
    if (!text) return ''
    
    // Convert markdown-like formatting
    let formatted = text
      // Convert URLs to clickable links
      .replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer" class="chat-link">🔗 Link</a>')
      // Bold text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      // Italic text
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      // Bullet points
      .replace(/^\s*[-•]\s+(.*$)/gm, '<li>$1</li>')
      // Numbered lists
      .replace(/^\s*(\d+)\.\s+(.*$)/gm, '<li><span class="list-number">$1.</span> $2</li>')
      // Line breaks
      .replace(/\n\n/g, '</p><p>')
      .replace(/\n/g, '<br>')
    
    // Wrap in paragraphs if not already
    if (!formatted.startsWith('<p>')) {
      formatted = '<p>' + formatted + '</p>'
    }
    
    return formatted
  }

  return (
    <>
      <div
        className={`chatbot-container ${isOpen ? 'open' : ''} ${isMinimized ? 'minimized' : ''} ${position} ${!hasBeenOpened ? 'animate' : ''}`}
        ref={chatContainerRef}
      >
        {isOpen ? (
          <div className="chat-window">
            <div className="chat-header">
              <div className="chat-header-content">
                <FaHeadset className="chat-header-icon" />
                <div className="chat-header-text">
                  <h3>BeeZee Cares Support</h3>
                  <span className="chat-status">Online</span>
                </div>
              </div>
              <div className="chat-header-actions">
                <button 
                  className="chat-action-btn position-btn"
                  onClick={togglePosition}
                  title="Switch side"
                >
                  <FaChevronDown className={position === 'left' ? 'rotate-right' : 'rotate-left'} />
                </button>
                <button 
                  className="chat-action-btn minimize-btn"
                  onClick={toggleMinimize}
                  title="Minimize"
                >
                  <FaChevronDown />
                </button>
                <button 
                  className="chat-action-btn close-btn"
                  onClick={toggleChat}
                  title="Close"
                >
                  <FaTimes />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                <div className="chat-messages">
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`message ${message.role === 'user' ? 'user-message' : 'assistant-message'}`}
                    >
                      <div className="message-icon">
                        {message.role === 'user' ? (
                          <span className="user-avatar">👤</span>
                        ) : (
                          <FaHeadset className="bot-avatar" />
                        )}
                      </div>
                      <div className="message-content">
                        {message.role === 'assistant' ? (
                          <span 
                            dangerouslySetInnerHTML={{ 
                              __html: formatMessage(message.displayedText || message.content) 
                            }} 
                          />
                        ) : (
                          message.content
                        )}
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="message assistant-message">
                      <div className="message-content loading">
                        <span className="typing-indicator">
                          <span></span>
                          <span></span>
                          <span></span>
                        </span>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <form className="chat-input-form" onSubmit={handleSendMessage}>
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Type your message..."
                    disabled={isLoading}
                    className="chat-input"
                  />
                  <button 
                    type="submit" 
                    className="chat-send-btn"
                    disabled={!inputMessage.trim() || isLoading}
                  >
                    <FaPaperPlane />
                  </button>
                </form>
              </>
            )}
          </div>
        ) : (
          <button 
            className="chat-icon"
            onClick={toggleChat}
            title="Chat with us"
          >
            <div className="chat-icon-inner">
              <FaHeadset />
              <FaStar className="sparkle-icon" />
            </div>
          </button>
        )}
      </div>
    </>
  )
}

export default Chatbot
