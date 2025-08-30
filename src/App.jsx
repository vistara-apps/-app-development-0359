import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import NewCampaign from './pages/NewCampaign'
import Campaigns from './pages/Campaigns'
import Insights from './pages/Insights'
import Settings from './pages/Settings'
import AuthProvider from './contexts/AuthContext'
import './App.css'

function App() {
  return (
    <AuthProvider>
      <div className="flex h-screen bg-bg">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/campaigns" element={<Campaigns />} />
            <Route path="/campaigns/new" element={<NewCampaign />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </AuthProvider>
  )
}

export default App