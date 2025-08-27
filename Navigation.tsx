import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap, Home, Info, Cog, BarChart, Users, Calendar } from 'lucide-react'
import { useScrollPosition } from '@/hooks'

const navigationItems = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: Info },
  { id: 'how-it-works', label: 'Technology', icon: Cog },
  { id: 'performance', label: 'Performance', icon: BarChart },
  { id: 'tech-stack', label: 'Architecture', icon: Zap },
  { id: 'impact-market', label: 'Impact', icon: Users },
  { id: 'roadmap', label: 'Roadmap', icon: Calendar },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const scrollPosition = useScrollPosition()

  // Update active section based on scroll position
  useEffect(() => {
    const sections = navigationItems.map(item => document.getElementById(item.id))
    const scrollPos = scrollPosition + 100

    for (let i = sections.length - 1; i >= 0; i--) {
      const section = sections[i]
      if (section && section.offsetTop <= scrollPos) {
        setActiveSection(navigationItems[i].id)
        break
      }
    }
  }, [scrollPosition])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  return (
    <>
      {/* Desktop Navigation */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrollPosition > 50 
            ? 'glass-morphism border-b border-electric-blue/30' 
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container-width">
          <div className="flex items-center justify-between h-16 px-4">
            {/* Logo */}
            <motion.div
              className="flex items-center space-x-2 cursor-pointer"
              onClick={() => scrollToSection('hero')}
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-8 h-8 bg-electric-blue rounded-lg flex items-center justify-center electric-glow">
                <Zap className="w-5 h-5 text-deep-navy" />
              </div>
              <span className="text-xl font-tech font-bold holographic-text">
                ElectroFog
              </span>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              {navigationItems.map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                    activeSection === item.id
                      ? 'text-electric-blue bg-electric-blue/10'
                      : 'text-gray-300 hover:text-electric-blue hover:bg-electric-blue/5'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <item.icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </motion.button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg glass-morphism"
              onClick={() => setIsOpen(!isOpen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-deep-navy/90 backdrop-blur-lg" />
            <motion.div
              className="absolute top-16 left-0 right-0 glass-morphism border-t border-electric-blue/30"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="container-width px-4 py-6">
                <div className="space-y-4">
                  {navigationItems.map((item, index) => (
                    <motion.button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                        activeSection === item.id
                          ? 'text-electric-blue bg-electric-blue/20 border border-electric-blue/50'
                          : 'text-gray-300 hover:text-electric-blue hover:bg-electric-blue/10'
                      }`}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ x: 5 }}
                    >
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-electric-blue z-50 origin-left"
        style={{
          scaleX: scrollPosition / (document.documentElement.scrollHeight - window.innerHeight)
        }}
      />
    </>
  )
}
