import React, { useState } from 'react'
import { Plus, Search, Filter, Download, Trash2 } from 'lucide-react'
import { useDocuments } from '../contexts/DocumentContext'
import DocumentUploader from '../components/DocumentUploader'
import DocumentViewer from '../components/DocumentViewer'
import ChatInterface from '../components/ChatInterface'

export default function Documents() {
  const { documents, currentDocument, setCurrentDocument, deleteDocument } = useDocuments()
  const [showUploader, setShowUploader] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.fileName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = selectedFilter === 'all' || 
      (selectedFilter === 'processed' && doc.summary) ||
      (selectedFilter === 'processing' && !doc.summary)
    return matchesSearch && matchesFilter
  })

  const handleDocumentClick = (document) => {
    setCurrentDocument(document)
  }

  const handleDeleteDocument = (documentId, e) => {
    e.stopPropagation()
    if (confirm('Are you sure you want to delete this document?')) {
      deleteDocument(documentId)
    }
  }

  return (
    <div className="h-screen flex flex-col lg:flex-row">
      {/* Document List Sidebar */}
      <div className="w-full lg:w-96 bg-surface border-r border-bg flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-bg">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-text-primary">Documents</h1>
            <button
              onClick={() => setShowUploader(true)}
              className="flex items-center space-x-2 px-3 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Upload</span>
            </button>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-bg border border-bg rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Filters */}
          <div className="flex space-x-2">
            {[
              { id: 'all', label: 'All' },
              { id: 'processed', label: 'Processed' },
              { id: 'processing', label: 'Processing' }
            ].map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  selectedFilter === filter.id
                    ? 'bg-primary text-white'
                    : 'bg-bg text-text-secondary hover:bg-text-secondary/10'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Document List */}
        <div className="flex-1 overflow-y-auto p-4">
          {filteredDocuments.length > 0 ? (
            <div className="space-y-3">
              {filteredDocuments.map((document) => (
                <div
                  key={document.documentId}
                  onClick={() => handleDocumentClick(document)}
                  className={`relative group cursor-pointer ${
                    currentDocument?.documentId === document.documentId ? 'ring-2 ring-primary' : ''
                  }`}
                >
                  <DocumentViewer document={document} variant="preview" />
                  <button
                    onClick={(e) => handleDeleteDocument(document.documentId, e)}
                    className="absolute top-2 right-2 p-1 bg-red-100 text-red-600 rounded opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-200"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-text-secondary">
              <Search className="w-12 h-12 mx-auto mb-4" />
              <p>No documents found</p>
              {searchQuery && (
                <p className="text-sm mt-1">Try adjusting your search terms</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Document Viewer */}
        <div className="flex-1 overflow-y-auto">
          {currentDocument ? (
            <div className="p-6">
              <DocumentViewer document={currentDocument} variant="highlighted" />
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-text-secondary">
              <div className="text-center">
                <DocumentViewer document={null} />
              </div>
            </div>
          )}
        </div>

        {/* Chat Interface */}
        <div className="w-full lg:w-96 border-t lg:border-t-0 lg:border-l border-bg">
          <div className="h-full lg:h-screen p-4">
            <ChatInterface />
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploader && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-surface rounded-xl shadow-modal p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-text-primary">Upload Document</h2>
              <button
                onClick={() => setShowUploader(false)}
                className="text-text-secondary hover:text-text-primary"
              >
                ×
              </button>
            </div>
            <DocumentUploader variant="dragDrop" />
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setShowUploader(false)}
                className="px-4 py-2 text-text-secondary hover:text-text-primary"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}