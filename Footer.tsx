import React from 'react'
import { motion } from 'framer-motion'
import { 
  Zap, Mail, Phone, MapPin, Github, Linkedin, 
  Twitter, Heart, Globe, Shield, Award 
} from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: 'Technology',
      links: [
        { label: 'How It Works', href: '#how-it-works' },
        { label: 'Performance', href: '#performance' },
        { label: 'Technical Stack', href: '#tech-stack' },
        { label: 'System Diagram', href: '#tech-stack' }
      ]
    },
    {
      title: 'Markets',
      links: [
        { label: 'Rural Communities', href: '#impact-market' },
        { label: 'Disaster Relief', href: '#impact-market' },
        { label: 'Industrial Applications', href: '#impact-market' },
        { label: 'Urban Integration', href: '#impact-market' }
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '#about' },
        { label: 'Roadmap', href: '#roadmap' },
        { label: 'Partnerships', href: '#roadmap' },
        { label: 'Contact', href: '#contact' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { label: 'Documentation', href: '#' },
        { label: 'Research Papers', href: '#' },
        { label: 'Case Studies', href: '#' },
        { label: 'Support', href: '#' }
      ]
    }
  ]

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Mail, href: 'mailto:contact@electrofog.com', label: 'Email' }
  ]

  const achievements = [
    { icon: Award, text: '2024 Innovation Award' },
    { icon: Shield, text: 'Safety Certified' },
    { icon: Globe, text: 'Global Impact' }
  ]

  return (
    <footer className="bg-gradient-to-br from-deep-navy via-charcoal to-dark-slate relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-electric-blue/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-electric-green/30 rounded-full blur-3xl"></div>
      </div>

      <div className="container-width relative z-10 px-4 py-16">
        {/* Main footer content */}
        <div className="grid lg:grid-cols-6 gap-8 mb-12">
          {/* Brand section */}
          <div className="lg:col-span-2">
            <motion.div
              className="flex items-center space-x-2 mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="w-10 h-10 bg-electric-blue rounded-lg flex items-center justify-center electric-glow">
                <Zap className="w-6 h-6 text-deep-navy" />
              </div>
              <span className="text-2xl font-tech font-bold holographic-text">
                ElectroFog
              </span>
            </motion.div>

            <motion.p
              className="text-gray-300 mb-6 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Revolutionary electrostatic fog harvesting technology that transforms 
              atmospheric moisture into clean water for communities worldwide.
            </motion.p>

            {/* Contact info */}
            <div className="space-y-3">
              <motion.div
                className="flex items-center space-x-3 text-gray-400"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <Mail className="w-4 h-4" />
                <span className="text-sm">contact@electrofog.com</span>
              </motion.div>
              <motion.div
                className="flex items-center space-x-3 text-gray-400"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </motion.div>
              <motion.div
                className="flex items-start space-x-3 text-gray-400"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <MapPin className="w-4 h-4 mt-0.5" />
                <span className="text-sm">Innovation District<br />Tech Valley, CA 94000</span>
              </motion.div>
            </div>
          </div>

          {/* Links sections */}
          {footerSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index + 1) * 0.1 }}
            >
              <h4 className="text-lg font-semibold text-white mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      className="text-gray-400 hover:text-electric-blue transition-colors text-sm"
                      whileHover={{ x: 5 }}
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Achievements */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-6 mb-8 py-6 border-t border-b border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.text}
              className="flex items-center space-x-2 text-gray-400"
              whileHover={{ scale: 1.05, color: '#00d4ff' }}
              transition={{ delay: index * 0.1 }}
            >
              <achievement.icon className="w-5 h-5" />
              <span className="text-sm font-medium">{achievement.text}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Copyright */}
          <motion.div
            className="flex items-center space-x-2 text-gray-400 text-sm mb-4 md:mb-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <span>© {currentYear} ElectroFog Technologies.</span>
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-400" />
            <span>for a better world.</span>
          </motion.div>

          {/* Social links */}
          <motion.div
            className="flex items-center space-x-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                className="w-10 h-10 glass-morphism rounded-lg flex items-center justify-center text-gray-400 hover:text-electric-blue transition-colors"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
