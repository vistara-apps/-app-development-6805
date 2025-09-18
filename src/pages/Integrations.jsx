import React, { useState } from 'react'
import { Zap, Check, ExternalLink, Settings, Plus, AlertCircle } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function Integrations() {
  const { workspace, setWorkspace } = useAuth()
  const [connectingService, setConnectingService] = useState(null)

  const integrations = [
    {
      id: 'slack',
      name: 'Slack',
      description: 'Send synthesized summaries and checklists directly to Slack channels',
      icon: '💬',
      color: 'bg-purple-100 text-purple-600',
      features: [
        'Automatic summary posting',
        'Interactive checklist management',
        'Channel-specific configurations',
        'Real-time notifications'
      ],
      connected: workspace.integrations.slack.connected,
      status: workspace.integrations.slack.connected ? 'Connected' : 'Not Connected'
    },
    {
      id: 'confluence',
      name: 'Confluence',
      description: 'Import pages and documents directly from your Confluence workspace',
      icon: '📚',
      color: 'bg-blue-100 text-blue-600',
      features: [
        'Direct page import',
        'Space monitoring',
        'Automatic content updates',
        'Bulk processing'
      ],
      connected: workspace.integrations.confluence.connected,
      status: workspace.integrations.confluence.connected ? 'Connected' : 'Not Connected'
    },
    {
      id: 'teams',
      name: 'Microsoft Teams',
      description: 'Collaborate with your team using Teams integration',
      icon: '👥',
      color: 'bg-indigo-100 text-indigo-600',
      features: [
        'Teams chat integration',
        'File sharing',
        'Meeting summaries',
        'Bot notifications'
      ],
      connected: false,
      status: 'Coming Soon',
      comingSoon: true
    },
    {
      id: 'gdrive',
      name: 'Google Drive',
      description: 'Access and process documents stored in Google Drive',
      icon: '📁',
      color: 'bg-green-100 text-green-600',
      features: [
        'Direct file access',
        'Folder monitoring',
        'Auto-sync capabilities',
        'Shared drive support'
      ],
      connected: false,
      status: 'Coming Soon',
      comingSoon: true
    }
  ]

  const handleConnect = async (serviceId) => {
    setConnectingService(serviceId)
    
    // Simulate connection process
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setWorkspace(prev => ({
      ...prev,
      integrations: {
        ...prev.integrations,
        [serviceId]: {
          ...prev.integrations[serviceId],
          connected: true
        }
      }
    }))
    
    setConnectingService(null)
  }

  const handleDisconnect = (serviceId) => {
    if (confirm(`Are you sure you want to disconnect ${serviceId}?`)) {
      setWorkspace(prev => ({
        ...prev,
        integrations: {
          ...prev.integrations,
          [serviceId]: {
            ...prev.integrations[serviceId],
            connected: false
          }
        }
      }))
    }
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">Integrations</h1>
        <p className="text-text-secondary mt-2">
          Connect DocuSynth Pro with your favorite tools to streamline your workflow.
        </p>
      </div>

      {/* Integration Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {integrations.map((integration) => (
          <div key={integration.id} className="bg-surface rounded-xl shadow-card p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 rounded-lg ${integration.color} flex items-center justify-center text-2xl`}>
                  {integration.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">{integration.name}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    {integration.connected ? (
                      <span className="flex items-center text-sm text-accent">
                        <Check className="w-4 h-4 mr-1" />
                        Connected
                      </span>
                    ) : integration.comingSoon ? (
                      <span className="flex items-center text-sm text-yellow-600">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        Coming Soon
                      </span>
                    ) : (
                      <span className="text-sm text-text-secondary">Not Connected</span>
                    )}
                  </div>
                </div>
              </div>
              <button className="p-1 text-text-secondary hover:text-text-primary">
                <Settings className="w-4 h-4" />
              </button>
            </div>

            {/* Description */}
            <p className="text-text-secondary text-sm mb-4">{integration.description}</p>

            {/* Features */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-text-primary mb-2">Features:</h4>
              <ul className="space-y-1">
                {integration.features.map((feature, index) => (
                  <li key={index} className="text-sm text-text-secondary flex items-center">
                    <Check className="w-3 h-3 mr-2 text-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between">
              {integration.comingSoon ? (
                <button
                  disabled
                  className="flex items-center space-x-2 px-4 py-2 bg-text-secondary/10 text-text-secondary rounded-lg cursor-not-allowed"
                >
                  <span>Coming Soon</span>
                </button>
              ) : integration.connected ? (
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleDisconnect(integration.id)}
                    className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    Disconnect
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors">
                    <Settings className="w-4 h-4" />
                    <span>Configure</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => handleConnect(integration.id)}
                  disabled={connectingService === integration.id}
                  className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors"
                >
                  {connectingService === integration.id ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Connecting...</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>Connect</span>
                    </>
                  )}
                </button>
              )}
              
              <button className="p-2 text-text-secondary hover:text-text-primary">
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Connected Services Summary */}
      {workspace.integrations.slack.connected || workspace.integrations.confluence.connected ? (
        <div className="mt-8 bg-accent/5 border border-accent/20 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-3">Active Integrations</h3>
          <div className="space-y-2">
            {workspace.integrations.slack.connected && (
              <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-text-primary">Slack integration is active</span>
                </div>
                <span className="text-sm text-text-secondary">3 channels configured</span>
              </div>
            )}
            {workspace.integrations.confluence.connected && (
              <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-text-primary">Confluence integration is active</span>
                </div>
                <span className="text-sm text-text-secondary">5 spaces monitored</span>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  )
}