import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, MessageSquare, Send, 
  Clock, X, User, ChevronDown, ChevronUp 
} from 'lucide-react';

const ContactInfo = () => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden">
    <div className="p-6 border-b border-gray-100">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Contact Information</h2>
      <div className="space-y-4">
        <div className="flex items-start">
          <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
            <Phone size={20} />
          </div>
          <div className="ml-4">
            <h3 className="text-sm font-medium text-gray-900">Phone</h3>
            <p className="mt-1 text-sm text-gray-600">+1 (555) 123-4567</p>
            <p className="text-xs text-gray-500">Monday to Friday, 9AM to 5PM EST</p>
          </div>
        </div>
        
        <div className="flex items-start">
          <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
            <Mail size={20} />
          </div>
          <div className="ml-4">
            <h3 className="text-sm font-medium text-gray-900">Email</h3>
            <p className="mt-1 text-sm text-gray-600">support@ems-system.com</p>
            <p className="text-xs text-gray-500">We respond within 24 hours</p>
          </div>
        </div>
        
        <div className="flex items-start">
          <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
            <MapPin size={20} />
          </div>
          <div className="ml-4">
            <h3 className="text-sm font-medium text-gray-900">Address</h3>
            <p className="mt-1 text-sm text-gray-600">123 Business Avenue, Suite 100</p>
            <p className="text-xs text-gray-500">New York, NY 10001</p>
          </div>
        </div>
      </div>
    </div>
    
    <div className="p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Support Hours</h2>
      <div className="space-y-3">
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-700">Monday - Friday</span>
          <span className="text-gray-900 font-medium">9:00 AM - 5:00 PM EST</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-700">Saturday</span>
          <span className="text-gray-900 font-medium">10:00 AM - 2:00 PM EST</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-700">Sunday</span>
          <span className="text-gray-900 font-medium">Closed</span>
        </div>
      </div>
      
      <div className="mt-6">
        <h3 className="text-sm font-medium text-gray-900 mb-2">Holiday Schedule</h3>
        <p className="text-sm text-gray-600">
          We observe all federal holidays. For urgent matters during holidays, 
          please use our emergency contact form.
        </p>
      </div>
    </div>
  </div>
);

const FAQItem = ({ 
  question, 
  answer 
}: { 
  question: string; 
  answer: string; 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        className="flex justify-between items-center w-full py-4 text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-sm font-medium text-gray-900">{question}</span>
        {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {isOpen && (
        <div className="pb-4">
          <p className="text-sm text-gray-600">{answer}</p>
        </div>
      )}
    </div>
  );
};

const Contact = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [messages, setMessages] = useState<{ text: string; sender: 'user' | 'support'; time: Date }[]>([
    {
      text: "Hello! How can I help you today?",
      sender: "support",
      time: new Date()
    }
  ]);

  const handleSendMessage = () => {
    if (messageText.trim() === '') return;
    
    const newMessage = {
      text: messageText,
      sender: 'user' as const,
      time: new Date()
    };
    
    setMessages([...messages, newMessage]);
    setMessageText('');
    
    // Simulate a response after a short delay
    setTimeout(() => {
      const responseMessage = {
        text: "Thanks for reaching out! Our team will get back to you shortly. Is there anything else I can help you with?",
        sender: 'support' as const,
        time: new Date()
      };
      setMessages(prev => [...prev, responseMessage]);
    }, 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Contact Information */}
      <div className="lg:col-span-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Contact & Support</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <ContactInfo />
          
          {/* FAQ Section */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Frequently Asked Questions</h2>
              <div className="divide-y divide-gray-200">
                <FAQItem
                  question="How do I reset my password?"
                  answer="Click on the 'Forgot Password' link on the login page and follow the instructions sent to your email."
                />
                <FAQItem
                  question="Can I import users from a CSV file?"
                  answer="Yes, you can import users from CSV or directly connect to Google Sheets. Go to User Management and click 'Import from Sheets'."
                />
                <FAQItem
                  question="How do I upload a new document?"
                  answer="Navigate to the Documents page and click the 'Upload Document' button. You can upload PDF files up to 10MB in size."
                />
                <FAQItem
                  question="Where can I change user permissions?"
                  answer="You can modify user permissions in the User Management section. Click on the edit icon for the specific user."
                />
                <FAQItem
                  question="Is there a mobile app available?"
                  answer="We currently offer a responsive web application that works well on mobile devices. A dedicated mobile app is planned for future releases."
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Contact Form */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Send us a Message</h2>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="label">Name</label>
                <input id="name" type="text" className="input" placeholder="Your name" />
              </div>
              <div>
                <label htmlFor="email" className="label">Email</label>
                <input id="email" type="email" className="input" placeholder="your.email@example.com" />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="label">Subject</label>
              <input id="subject" type="text" className="input" placeholder="How can we help?" />
            </div>
            <div>
              <label htmlFor="message" className="label">Message</label>
              <textarea id="message" rows={4} className="input" placeholder="Enter your message here"></textarea>
            </div>
            <div>
              <button type="button" className="btn-primary">Send Message</button>
            </div>
          </form>
        </div>
      </div>

      {/* Live Chat Widget */}
      <div className="lg:col-span-1">
        {isChatOpen ? (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden h-[600px] flex flex-col animate-slide-up">
            <div className="bg-primary-500 text-white p-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 bg-white rounded-full flex items-center justify-center text-primary-500">
                  <User size={18} />
                </div>
                <div>
                  <h3 className="font-medium">Live Support</h3>
                  <div className="flex items-center text-xs">
                    <div className="h-2 w-2 rounded-full bg-success-400 mr-1"></div>
                    <span>Online</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsChatOpen(false)}
                className="text-white hover:text-gray-200"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto">
              {messages.map((message, index) => (
                <div 
                  key={index} 
                  className={`mb-4 max-w-[75%] ${message.sender === 'user' ? 'ml-auto' : ''}`}
                >
                  <div 
                    className={`p-3 rounded-lg ${
                      message.sender === 'user' 
                        ? 'bg-primary-500 text-white rounded-tr-none' 
                        : 'bg-gray-100 text-gray-800 rounded-tl-none'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                  <p className={`text-xs mt-1 ${
                    message.sender === 'user' ? 'text-right text-gray-500' : 'text-gray-500'
                  }`}>
                    {message.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="p-3 border-t border-gray-200">
              <div className="flex items-end gap-2">
                <div className="flex-grow">
                  <textarea 
                    className="input min-h-[60px] py-2 resize-none"
                    placeholder="Type your message..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyDown={handleKeyDown}
                  ></textarea>
                </div>
                <button 
                  className="btn-primary h-10 w-10 flex items-center justify-center p-0"
                  onClick={handleSendMessage}
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="fixed bottom-6 right-6 z-10">
            <button 
              onClick={() => setIsChatOpen(true)}
              className="btn-primary flex items-center gap-2 shadow-xl"
            >
              <MessageSquare size={20} />
              <span>Chat with Support</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Contact;