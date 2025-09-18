import React, { useState } from 'react'
import { Send, MessageCircle, Loader } from 'lucide-react'
import { useDocuments } from '../contexts/DocumentContext'

export default function ChatInterface({ variant = 'default' }) {
  const [messages, setMessages] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { currentDocument } = useDocuments()

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !currentDocument) return

    const userMessage = {
      id: Date.now(),
      text: inputValue,
      type: 'user',
      timestamp: new Date().toISOString()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        text: `Based on the document "${currentDocument.fileName}", here's what I found: ${generateMockResponse(inputValue)}`,
        type: 'ai',
        timestamp: new Date().toISOString()
      }
      setMessages(prev => [...prev, aiResponse])
      setIsLoading(false)
    }, 1500)
  }

  const generateMockResponse = (question) => {
    const responses = [
      "The document indicates several key action items that require immediate attention from the project team.",
      "According to the analysis, the main priorities include process optimization and stakeholder alignment.",
      "The document suggests that the timeline should be reviewed and updated based on current resource availability.",
      "Key findings show that collaboration between teams needs improvement to meet the stated objectives."
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  if (!currentDocument) {
    return (
      <div className="flex items-center justify-center h-64 text-text-secondary">
        <div className="text-center">
          <MessageCircle className="w-12 h-12 mx-auto mb-4" />
          <p>Select a document to start asking questions</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-surface rounded-xl shadow-card h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-bg">
        <h3 className="font-semibold text-text-primary">Document Q&A</h3>
        <p className="text-sm text-text-secondary mt-1">
          Ask questions about "{currentDocument.fileName}"
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 min-h-0">
        {messages.length === 0 ? (
          <div className="text-center text-text-secondary py-8">
            <MessageCircle className="w-8 h-8 mx-auto mb-2" />
            <p>Ask any question about this document</p>
            <p className="text-xs mt-1">Try: "What are the main action items?"</p>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] px-4 py-2 rounded-lg ${
                  message.type === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-bg text-text-primary'
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <p className={`text-xs mt-1 ${
                  message.type === 'user' ? 'text-white/70' : 'text-text-secondary'
                }`}>
                  {new Date(message.timestamp).toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))
        )}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-bg text-text-primary px-4 py-2 rounded-lg flex items-center space-x-2">
              <Loader className="w-4 h-4 animate-spin" />
              <span className="text-sm">Analyzing document...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-bg">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask a question about this document..."
            className="flex-1 px-3 py-2 border border-bg rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            disabled={isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isLoading}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}