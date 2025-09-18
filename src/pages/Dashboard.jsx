import React from 'react'
import { FileText, Clock, CheckCircle, TrendingUp, Users, Zap } from 'lucide-react'
import { useDocuments } from '../contexts/DocumentContext'
import DocumentViewer from '../components/DocumentViewer'

export default function Dashboard() {
  const { documents } = useDocuments()

  const recentDocuments = documents.slice(0, 3)
  const totalDocuments = documents.length
  const processedDocuments = documents.filter(doc => doc.summary).length
  const totalActionItems = documents.reduce((acc, doc) => acc + (doc.checklists?.length || 0), 0)
  const completedItems = documents.reduce(
    (acc, doc) => acc + (doc.checklists?.filter(item => item.completed).length || 0), 
    0
  )

  const stats = [
    {
      name: 'Total Documents',
      value: totalDocuments,
      icon: FileText,
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      name: 'Processed',
      value: processedDocuments,
      icon: CheckCircle,
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      name: 'Action Items',
      value: totalActionItems,
      icon: TrendingUp,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      name: 'Completed',
      value: completedItems,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    }
  ]

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-text-secondary mt-2">
          Welcome back! Here's an overview of your document synthesis activity.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-surface rounded-xl shadow-card p-6">
            <div className="flex items-center">
              <div className={`${stat.bgColor} rounded-lg p-3`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-text-secondary">{stat.name}</p>
                <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Documents */}
        <div className="lg:col-span-2">
          <div className="bg-surface rounded-xl shadow-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-text-primary">Recent Documents</h2>
              <button className="text-primary hover:text-primary/80 text-sm font-medium">
                View All
              </button>
            </div>
            
            {recentDocuments.length > 0 ? (
              <div className="space-y-4">
                {recentDocuments.map((document) => (
                  <DocumentViewer key={document.documentId} document={document} variant="preview" />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-text-secondary">
                <FileText className="w-12 h-12 mx-auto mb-4" />
                <p className="text-lg font-medium mb-2">No documents yet</p>
                <p>Upload your first document to get started with AI synthesis.</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions & Integrations */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-surface rounded-xl shadow-card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center space-x-3 p-3 bg-primary/5 hover:bg-primary/10 rounded-lg transition-colors">
                <FileText className="w-5 h-5 text-primary" />
                <span className="text-text-primary font-medium">Upload Document</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 bg-accent/5 hover:bg-accent/10 rounded-lg transition-colors">
                <Zap className="w-5 h-5 text-accent" />
                <span className="text-text-primary font-medium">Connect Slack</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors">
                <Users className="w-5 h-5 text-yellow-600" />
                <span className="text-text-primary font-medium">Invite Team</span>
              </button>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="bg-surface rounded-xl shadow-card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {processedDocuments > 0 ? (
                <>
                  <div className="flex items-center space-x-3 text-sm">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span className="text-text-secondary">Document processed successfully</span>
                    <span className="text-text-secondary">2m ago</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-text-secondary">New action items extracted</span>
                    <span className="text-text-secondary">5m ago</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-text-secondary">Summary generated</span>
                    <span className="text-text-secondary">8m ago</span>
                  </div>
                </>
              ) : (
                <p className="text-text-secondary text-sm">No recent activity</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}