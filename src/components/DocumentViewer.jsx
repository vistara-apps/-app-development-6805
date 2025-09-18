import React, { useState } from 'react'
import { FileText, Clock, CheckCircle, Circle, AlertTriangle, Star } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

export default function DocumentViewer({ document, variant = 'preview' }) {
  const [selectedChecklist, setSelectedChecklist] = useState(null)

  if (!document) {
    return (
      <div className="flex items-center justify-center h-64 text-text-secondary">
        <div className="text-center">
          <FileText className="w-12 h-12 mx-auto mb-4" />
          <p>Select a document to view details</p>
        </div>
      </div>
    )
  }

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high':
        return <AlertTriangle className="w-4 h-4 text-red-500" />
      case 'medium':
        return <Star className="w-4 h-4 text-yellow-500" />
      default:
        return <Circle className="w-4 h-4 text-text-secondary" />
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-50 border-red-200'
      case 'medium':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      default:
        return 'text-text-secondary bg-bg border-text-secondary/20'
    }
  }

  if (variant === 'highlighted') {
    return (
      <div className="bg-surface rounded-xl shadow-card p-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-2">{document.fileName}</h2>
            <div className="flex items-center space-x-4 text-sm text-text-secondary">
              <span className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                {new Date(document.createdAt).toLocaleDateString()}
              </span>
              <span className="px-2 py-1 bg-accent/10 text-accent rounded-full text-xs">
                {document.contentType}
              </span>
            </div>
          </div>
        </div>

        {/* Summary Section */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-text-primary mb-3">Executive Summary</h3>
          <div className="bg-bg rounded-lg p-4 border-l-4 border-primary">
            <ReactMarkdown className="prose prose-sm max-w-none">
              {document.summary || 'Processing document summary...'}
            </ReactMarkdown>
          </div>
        </div>

        {/* Action Items */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-text-primary mb-3">Action Items</h3>
          <div className="space-y-2">
            {document.checklists?.map((item) => (
              <div
                key={item.id}
                className={`flex items-center space-x-3 p-3 rounded-lg border transition-all cursor-pointer ${
                  selectedChecklist === item.id
                    ? 'bg-primary/5 border-primary'
                    : 'bg-surface border-text-secondary/20 hover:border-text-secondary/40'
                }`}
                onClick={() => setSelectedChecklist(selectedChecklist === item.id ? null : item.id)}
              >
                <button className="flex-shrink-0">
                  {item.completed ? (
                    <CheckCircle className="w-5 h-5 text-accent" />
                  ) : (
                    <Circle className="w-5 h-5 text-text-secondary" />
                  )}
                </button>
                <span className={`flex-1 ${item.completed ? 'line-through text-text-secondary' : 'text-text-primary'}`}>
                  {item.text}
                </span>
                <div className="flex items-center space-x-2">
                  {getPriorityIcon(item.priority)}
                  <span className={`px-2 py-1 rounded-full text-xs border ${getPriorityColor(item.priority)}`}>
                    {item.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Document Content Preview */}
        <div>
          <h3 className="text-lg font-semibold text-text-primary mb-3">Document Content</h3>
          <div className="bg-bg rounded-lg p-4 max-h-64 overflow-y-auto">
            <p className="text-text-secondary text-sm">
              {document.processedText || 'Processing document content...'}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-surface rounded-lg shadow-card p-4 hover:shadow-lg transition-shadow cursor-pointer">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <FileText className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-text-primary truncate">{document.fileName}</h3>
          <p className="text-sm text-text-secondary mt-1">
            {document.summary ? 'Processed' : 'Processing...'}
          </p>
          <div className="flex items-center mt-2 text-xs text-text-secondary">
            <Clock className="w-3 h-3 mr-1" />
            {new Date(document.createdAt).toLocaleDateString()}
          </div>
        </div>
        <div className="flex-shrink-0">
          {document.summary ? (
            <CheckCircle className="w-5 h-5 text-accent" />
          ) : (
            <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          )}
        </div>
      </div>
    </div>
  )
}