import React, { createContext, useContext, useState } from 'react'

const DocumentContext = createContext()

export function useDocuments() {
  const context = useContext(DocumentContext)
  if (!context) {
    throw new Error('useDocuments must be used within a DocumentProvider')
  }
  return context
}

export function DocumentProvider({ children }) {
  const [documents, setDocuments] = useState([])
  const [currentDocument, setCurrentDocument] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const addDocument = (document) => {
    const newDoc = {
      documentId: Date.now().toString(),
      workspaceId: 'workspace-123',
      fileName: document.name,
      contentType: document.type,
      sourceUrl: null,
      processedText: '',
      summary: '',
      checklists: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      file: document
    }
    setDocuments(prev => [newDoc, ...prev])
    return newDoc
  }

  const updateDocument = (documentId, updates) => {
    setDocuments(prev => 
      prev.map(doc => 
        doc.documentId === documentId 
          ? { ...doc, ...updates, updatedAt: new Date().toISOString() }
          : doc
      )
    )
  }

  const deleteDocument = (documentId) => {
    setDocuments(prev => prev.filter(doc => doc.documentId !== documentId))
    if (currentDocument?.documentId === documentId) {
      setCurrentDocument(null)
    }
  }

  return (
    <DocumentContext.Provider value={{
      documents,
      currentDocument,
      isProcessing,
      setCurrentDocument,
      setIsProcessing,
      addDocument,
      updateDocument,
      deleteDocument
    }}>
      {children}
    </DocumentContext.Provider>
  )
}