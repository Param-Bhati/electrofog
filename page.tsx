'use client';
import React, { useEffect } from 'react'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import HeroSection from './components/sections/HeroSection'
import AboutSection from './components/sections/AboutSection'
import HowItWorksSection from './components/sections/HowItWorksSection'
import PerformancePricingSection from './components/sections/PerformancePricingSection'
import TechStackSection from './components/sections/TechStackSection'
import ImpactMarketSection from './components/sections/ImpactMarketSection'
import RoadmapSection from './components/sections/RoadmapSection'

export default function HomePage() {
  useEffect(() => {
    // Initialize smooth scrolling behavior
    document.documentElement.style.scrollBehavior = 'smooth'

    // Create floating particles in background
    const createFloatingParticles = () => {
      const particlesContainer = document.getElementById('particles-background')
      if (!particlesContainer) return

      // Clear existing particles
      particlesContainer.innerHTML = ''

      // Create new particles
      for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div')
        particle.className = 'absolute w-1 h-1 bg-electric-blue rounded-full opacity-30'
        particle.style.left = `${Math.random() * 100}%`
        particle.style.top = `${Math.random() * 100}%`
        particle.style.animationDelay = `${Math.random() * 5}s`
        particle.style.animationDuration = `${5 + Math.random() * 10}s`
        particle.style.animation = 'float 10s ease-in-out infinite'

        particlesContainer.appendChild(particle)
      }
    }

    // Initialize particles
    createFloatingParticles()

    // Cleanup on unmount
    return () => {
      const particlesContainer = document.getElementById('particles-background')
      if (particlesContainer) {
        particlesContainer.innerHTML = ''
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-electric-gradient text-white">
      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="relative">
        {/* Hero Section */}
        <HeroSection />

        {/* About Section */}
        <AboutSection />

        {/* How It Works Section */}
        <HowItWorksSection />

        {/* Performance & Pricing Section */}
        <PerformancePricingSection />

        {/* Tech Stack Section */}
        <TechStackSection />

        {/* Impact & Market Section */}
        <ImpactMarketSection />

        {/* Roadmap Section */}
        <RoadmapSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Background decorative elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-electric-blue/5 to-electric-green/5 animate-pulse"></div>

        {/* Corner decorations */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-electric-blue/10 rounded-full blur-3xl"></div>
        <div className="absolute top-0 right-0 w-24 h-24 bg-electric-purple/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-electric-green/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-28 h-28 bg-yellow-400/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  )
}
