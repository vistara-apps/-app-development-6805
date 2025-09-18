import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Documents from './pages/Documents'
import Integrations from './pages/Integrations'
import Settings from './pages/Settings'
import { DocumentProvider } from './contexts/DocumentContext'
import { AuthProvider } from './contexts/AuthContext'

function App() {
  return (
    <AuthProvider>
      <DocumentProvider>
        <AppShell>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/integrations" element={<Integrations />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </AppShell>
      </DocumentProvider>
    </AuthProvider>
  )
}

export default App