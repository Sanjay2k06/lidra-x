import React, { useState } from 'react';
import { Toaster } from './components/ui/sonner';
import Header from './components/Header';
import Hero from './components/Hero';
import ArchitectureVisualization from './components/ArchitectureVisualization';
import AnalysisDemo from './components/AnalysisDemo';
import FeaturesGrid from './components/FeaturesGrid';
import TechnicalDetails from './components/TechnicalDetails';
import VoiceChatInterface from './components/VoiceChatInterface';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  const [showChat, setShowChat] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground dark">
      <Header />
      <main className="relative">
        <Hero />
        <ArchitectureVisualization />
        <AnalysisDemo />
        <FeaturesGrid />
        <TechnicalDetails />
      </main>
      <Footer />
      
      {/* Floating Chat/Voice Button */}
      <button
        onClick={() => setShowChat(!showChat)}
        className="fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-glow hover:scale-110 transition-transform duration-300 flex items-center justify-center"
        aria-label="Toggle voice chat"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          className="h-6 w-6" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
        </svg>
      </button>

      {/* Voice/Chat Interface Modal */}
      {showChat && (
        <VoiceChatInterface onClose={() => setShowChat(false)} />
      )}
      
      <Toaster />
    </div>
  );
}
