import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState({
    userId: 'user-123',
    email: 'demo@docusynth.com',
    name: 'Demo User',
    role: 'admin',
    subscriptionTier: 'pro'
  })

  const [workspace, setWorkspace] = useState({
    workspaceId: 'workspace-123',
    name: 'Demo Workspace',
    integrations: {
      slack: { connected: false, channels: [] },
      confluence: { connected: false, spaces: [] }
    }
  })

  return (
    <AuthContext.Provider value={{
      user,
      workspace,
      setUser,
      setWorkspace
    }}>
      {children}
    </AuthContext.Provider>
  )
}