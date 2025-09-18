import React, { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, FileText, AlertCircle } from 'lucide-react'
import { useDocuments } from '../contexts/DocumentContext'

export default function DocumentUploader({ variant = 'dragDrop' }) {
  const { addDocument, setIsProcessing } = useDocuments()

  const onDrop = useCallback(async (acceptedFiles) => {
    for (const file of acceptedFiles) {
      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        alert(`File ${file.name} is too large. Maximum size is 10MB.`)
        continue
      }
      
      const document = addDocument(file)
      setIsProcessing(true)
      
      try {
        // Simulate processing time
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        // Mock AI processing result
        const mockSummary = `This document discusses key business strategies and operational improvements. The main focus areas include process optimization, team collaboration, and technological advancement. Key stakeholders have identified several action items that require immediate attention.`
        
        const mockChecklist = [
          { id: 1, text: 'Review current operational processes', completed: false, priority: 'high' },
          { id: 2, text: 'Schedule team alignment meeting', completed: false, priority: 'medium' },
          { id: 3, text: 'Update project timelines', completed: false, priority: 'high' },
          { id: 4, text: 'Prepare quarterly business review', completed: false, priority: 'low' }
        ]

        // Update document with AI results
        setTimeout(() => {
          document.summary = mockSummary
          document.checklists = mockChecklist
          document.processedText = 'Full document content would be extracted here...'
          setIsProcessing(false)
        }, 1000)
        
      } catch (error) {
        console.error('Error processing document:', error)
        setIsProcessing(false)
      }
    }
  }, [addDocument, setIsProcessing])

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt'],
      'text/markdown': ['.md']
    },
    maxSize: 10 * 1024 * 1024 // 10MB
  })

  if (variant === 'browse') {
    return (
      <div className="text-center">
        <input {...getInputProps()} />
        <button
          {...getRootProps()}
          className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Upload className="w-4 h-4 mr-2" />
          Browse Files
        </button>
      </div>
    )
  }

  return (
    <div
      {...getRootProps()}
      className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
        isDragActive && !isDragReject
          ? 'border-primary bg-primary/5'
          : isDragReject
          ? 'border-red-500 bg-red-50'
          : 'border-text-secondary/30 hover:border-primary hover:bg-primary/5'
      }`}
    >
      <input {...getInputProps()} />
      
      <div className="space-y-4">
        {isDragReject ? (
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
        ) : (
          <div className={`w-12 h-12 mx-auto ${isDragActive ? 'text-primary' : 'text-text-secondary'}`}>
            <Upload className="w-full h-full" />
          </div>
        )}
        
        <div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            {isDragActive ? 'Drop files here' : 'Upload Documents'}
          </h3>
          <p className="text-text-secondary">
            {isDragReject 
              ? 'Invalid file type. Please upload PDF, DOCX, TXT, or MD files.'
              : 'Drag and drop files here, or click to browse'
            }
          </p>
          <p className="text-sm text-text-secondary mt-1">
            Supports PDF, DOCX, TXT, MD (max 10MB)
          </p>
        </div>
      </div>
    </div>
  )
}