import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Calendar, CheckCircle, Clock, Rocket, Target, 
  Beaker, Factory, Globe, Users, Award, 
  TrendingUp, Zap, Settings, Shield 
} from 'lucide-react'
import { useIntersectionObserver } from '@/hooks'

// Roadmap phases data
const roadmapPhases = [
  {
    id: 'research',
    phase: 'Phase 1',
    title: 'Research & Development',
    period: '2023 - 2024',
    status: 'completed',
    icon: Beaker,
    color: 'text-electric-green',
    bgColor: 'bg-electric-green/20',
    borderColor: 'border-electric-green',
    description: 'Fundamental research and prototype development',
    milestones: [
      {
        title: 'Initial Prototype Design',
        description: 'Basic electrostatic fog harvester concept',
        completion: '100%',
        date: 'Q1 2023',
        status: 'completed'
      },
      {
        title: 'Proof of Concept Testing',
        description: '0.18m² prototype yielding 2L/day',
        completion: '100%',
        date: 'Q2 2023',
        status: 'completed'
      },
      {
        title: 'Efficiency Optimization',
        description: 'Pulsed DC system achieving 5x improvement',
        completion: '100%',
        date: 'Q3 2023',
        status: 'completed'
      },
      {
        title: 'Safety & Compliance',
        description: 'Low-current high-voltage safety validation',
        completion: '100%',
        date: 'Q4 2023',
        status: 'completed'
      }
    ],
    achievements: [
      '2L/day water yield from 0.18m² prototype',
      '65 mL/Wh energy efficiency achieved',
      '20kV pulsed DC system validated',
      'Solar-powered operation confirmed'
    ]
  },
  {
    id: 'pilot',
    phase: 'Phase 2',
    title: 'Pilot Deployment',
    period: '2024 - 2025',
    status: 'active',
    icon: Rocket,
    color: 'text-electric-blue',
    bgColor: 'bg-electric-blue/20',
    borderColor: 'border-electric-blue',
    description: 'Field testing and pilot installations',
    milestones: [
      {
        title: 'Single Unit Development',
        description: '15m² system producing 167L/day',
        completion: '85%',
        date: 'Q1 2024',
        status: 'active'
      },
      {
        title: 'Field Testing Program',
        description: 'Multiple climate and location testing',
        completion: '70%',
        date: 'Q2 2024',
        status: 'active'
      },
      {
        title: 'Rural Community Pilots',
        description: 'Real-world deployment validation',
        completion: '40%',
        date: 'Q3 2024',
        status: 'active'
      },
      {
        title: 'Performance Optimization',
        description: 'Field data analysis and improvements',
        completion: '25%',
        date: 'Q4 2024',
        status: 'planned'
      }
    ],
    achievements: [
      'First 15m² pilot unit deployed',
      'Multi-climate testing initiated',
      'Rural community partnerships established',
      'Performance monitoring systems active'
    ]
  },
  {
    id: 'scale',
    phase: 'Phase 3',
    title: 'Commercial Scale',
    period: '2025 - 2026',
    status: 'planned',
    icon: Factory,
    color: 'text-electric-purple',
    bgColor: 'bg-electric-purple/20',
    borderColor: 'border-electric-purple',
    description: 'Manufacturing and commercial deployment',
    milestones: [
      {
        title: 'Manufacturing Setup',
        description: 'Production line for 90m² commercial units',
        completion: '0%',
        date: 'Q1 2025',
        status: 'planned'
      },
      {
        title: 'Supply Chain Development',
        description: 'Component sourcing and quality control',
        completion: '0%',
        date: 'Q2 2025',
        status: 'planned'
      },
      {
        title: 'Commercial Partnerships',
        description: 'Distribution and installation networks',
        completion: '0%',
        date: 'Q3 2025',
        status: 'planned'
      },
      {
        title: 'Market Launch',
        description: 'Full commercial availability',
        completion: '0%',
        date: 'Q4 2025',
        status: 'planned'
      }
    ],
    achievements: [
      'Manufacturing partnerships identified',
      'Commercial pricing models developed',
      'Regulatory approvals in progress',
      'Early adopter programs designed'
    ]
  },
  {
    id: 'global',
    phase: 'Phase 4',
    title: 'Global Expansion',
    period: '2026 - 2030',
    status: 'future',
    icon: Globe,
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-400/20',
    borderColor: 'border-yellow-400',
    description: 'Worldwide deployment and technology advancement',
    milestones: [
      {
        title: 'International Markets',
        description: 'Multi-country deployment programs',
        completion: '0%',
        date: 'Q1 2026',
        status: 'future'
      },
      {
        title: 'Technology Enhancement',
        description: 'Next-generation efficiency improvements',
        completion: '0%',
        date: 'Q2 2027',
        status: 'future'
      },
      {
        title: 'Mass Production',
        description: '10,000+ units annually',
        completion: '0%',
        date: 'Q3 2028',
        status: 'future'
      },
      {
        title: 'Impact Milestone',
        description: '1 million people served',
        completion: '0%',
        date: 'Q4 2030',
        status: 'future'
      }
    ],
    achievements: [
      'Global market strategy developed',
      'Technology roadmap established',
      'Sustainability targets defined',
      'Social impact framework created'
    ]
  }
]

// Status colors and icons
const getStatusConfig = (status: string) => {
  switch (status) {
    case 'completed':
      return { color: 'text-electric-green', bgColor: 'bg-electric-green', icon: CheckCircle }
    case 'active':
      return { color: 'text-electric-blue', bgColor: 'bg-electric-blue', icon: Clock }
    case 'planned':
      return { color: 'text-electric-purple', bgColor: 'bg-electric-purple', icon: Target }
    case 'future':
      return { color: 'text-yellow-400', bgColor: 'bg-yellow-400', icon: Rocket }
    default:
      return { color: 'text-gray-400', bgColor: 'bg-gray-400', icon: Clock }
  }
}

// Milestone component
function MilestoneCard({ milestone, phaseColor }: {
  milestone: any
  phaseColor: string
}) {
  const statusConfig = getStatusConfig(milestone.status)

  return (
    <motion.div
      className="glass-card p-4 border-l-4 border-current"
      style={{ borderColor: `var(--${phaseColor.replace('text-', '')})` }}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.02, x: 5 }}
    >
      <div className="flex items-center justify-between mb-2">
        <h5 className="font-semibold text-white">{milestone.title}</h5>
        <div className="flex items-center space-x-2">
          <statusConfig.icon className={`w-4 h-4 ${statusConfig.color}`} />
          <span className={`text-sm font-medium ${statusConfig.color}`}>
            {milestone.completion}
          </span>
        </div>
      </div>

      <p className="text-sm text-gray-300 mb-2">{milestone.description}</p>

      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400">{milestone.date}</span>
        <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
          <div 
            className={`h-full ${statusConfig.bgColor} transition-all duration-1000`}
            style={{ width: milestone.completion }}
          ></div>
        </div>
      </div>
    </motion.div>
  )
}

// Phase card component
function PhaseCard({ phase, isActive, onToggle }: {
  phase: typeof roadmapPhases[0]
  isActive: boolean
  onToggle: () => void
}) {
  const statusConfig = getStatusConfig(phase.status)

  return (
    <motion.div
      className={`glass-card p-6 rounded-2xl border-2 ${phase.borderColor} relative overflow-hidden cursor-pointer`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02, y: -5 }}
      onClick={onToggle}
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 ${phase.bgColor} opacity-0 ${
        isActive ? 'opacity-100' : ''
      } transition-opacity duration-500`}></div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <motion.div
              className={`${phase.color} p-3 rounded-lg bg-current/20`}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <phase.icon className="w-8 h-8" />
            </motion.div>
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-sm font-medium text-gray-400">{phase.phase}</span>
                <statusConfig.icon className={`w-4 h-4 ${statusConfig.color}`} />
              </div>
              <h3 className="text-xl font-bold text-white">{phase.title}</h3>
              <p className="text-gray-300">{phase.period}</p>
            </div>
          </div>

          <div className={`px-3 py-1 rounded-full text-xs font-semibold ${statusConfig.bgColor} text-deep-navy`}>
            {phase.status.toUpperCase()}
          </div>
        </div>

        <p className="text-gray-300 mb-6">{phase.description}</p>

        {/* Expanded content */}
        {isActive && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Milestones */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <Target className="w-5 h-5 mr-2" />
                  Milestones
                </h4>
                <div className="space-y-4">
                  {phase.milestones.map((milestone, index) => (
                    <MilestoneCard
                      key={index}
                      milestone={milestone}
                      phaseColor={phase.color}
                    />
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <Award className="w-5 h-5 mr-2" />
                  Key Achievements
                </h4>
                <div className="space-y-3">
                  {phase.achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start space-x-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className={`w-2 h-2 rounded-full mt-2 ${phase.color.replace('text-', 'bg-')}`}></div>
                      <span className="text-gray-300 text-sm">{achievement}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Impact metrics */}
                <div className="mt-6 p-4 bg-gray-800/50 rounded-lg">
                  <h5 className="font-semibold text-white mb-2">Phase Impact</h5>
                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div>
                      <div className={`text-lg font-bold font-tech ${phase.color}`}>
                        {phase.status === 'completed' ? '100%' : 
                         phase.status === 'active' ? '65%' : 
                         phase.status === 'planned' ? '0%' : 'TBD'}
                      </div>
                      <div className="text-xs text-gray-400">Progress</div>
                    </div>
                    <div>
                      <div className={`text-lg font-bold font-tech ${phase.color}`}>
                        {phase.milestones.length}
                      </div>
                      <div className="text-xs text-gray-400">Milestones</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

// Timeline visualization component
function TimelineVisualization() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const isInView = useIntersectionObserver(timelineRef, { threshold: 0.3 })

  return (
    <div ref={timelineRef} className="glass-card p-8 rounded-2xl mb-16">
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <h3 className="text-2xl font-bold holographic-text mb-4">
          Development Timeline
        </h3>
        <p className="text-lg text-gray-300">
          Strategic roadmap from research to global impact
        </p>
      </motion.div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-electric-green via-electric-blue via-electric-purple to-yellow-400 opacity-30"></div>

        {/* Timeline points */}
        <div className="space-y-16">
          {roadmapPhases.map((phase, index) => {
            const statusConfig = getStatusConfig(phase.status)

            return (
              <motion.div
                key={phase.id}
                className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.8 }}
              >
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <div className="glass-morphism p-6 rounded-xl">
                    <div className="flex items-center space-x-2 mb-2">
                      <phase.icon className={`w-6 h-6 ${phase.color}`} />
                      <span className="font-semibold text-white">{phase.title}</span>
                    </div>
                    <div className="text-sm text-gray-400 mb-2">{phase.period}</div>
                    <div className="text-sm text-gray-300">{phase.description}</div>
                  </div>
                </div>

                {/* Timeline point */}
                <div className="relative">
                  <motion.div
                    className={`w-4 h-4 rounded-full ${statusConfig.bgColor} border-4 border-deep-navy`}
                    whileHover={{ scale: 1.5 }}
                    animate={phase.status === 'active' ? { 
                      boxShadow: ['0 0 0 0 rgba(0, 212, 255, 0.7)', '0 0 0 10px rgba(0, 212, 255, 0)']
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>

                {/* Empty space for alternating layout */}
                <div className="flex-1"></div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// Future innovations component
function FutureInnovations() {
  const innovations = [
    {
      icon: Zap,
      title: 'Enhanced Efficiency',
      description: 'Next-gen materials and designs targeting 100+ mL/Wh',
      timeline: '2026-2027'
    },
    {
      icon: Settings,
      title: 'Smart Integration',
      description: 'IoT monitoring and AI-optimized operation',
      timeline: '2025-2026'
    },
    {
      icon: Shield,
      title: 'Climate Resilience',
      description: 'Extreme weather adaptation and durability',
      timeline: '2027-2028'
    },
    {
      icon: Users,
      title: 'Community Models',
      description: 'Cooperative ownership and maintenance programs',
      timeline: '2026-2030'
    }
  ]

  return (
    <div className="py-16">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h3 className="text-2xl font-bold holographic-text mb-4">
          Future Innovations
        </h3>
        <p className="text-lg text-gray-300">
          Continuous advancement toward maximum impact
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {innovations.map((innovation, index) => (
          <motion.div
            key={innovation.title}
            className="glass-card p-6 text-center relative overflow-hidden group"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            whileHover={{ scale: 1.05, y: -10 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <motion.div
              className="text-electric-blue mb-4 flex justify-center"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <innovation.icon className="w-8 h-8" />
            </motion.div>

            <h4 className="text-lg font-bold text-white mb-3">{innovation.title}</h4>
            <p className="text-sm text-gray-300 mb-4">{innovation.description}</p>
            <div className="text-sm font-medium text-electric-green">{innovation.timeline}</div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// Main Roadmap section
export default function RoadmapSection() {
  const [activePhase, setActivePhase] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const togglePhase = (id: string) => {
    setActivePhase(activePhase === id ? null : id)
  }

  return (
    <section 
      ref={sectionRef} 
      id="roadmap" 
      className="section-padding bg-gradient-to-br from-charcoal via-dark-slate to-deep-navy relative overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 right-1/3 w-80 h-80 bg-electric-purple/40 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/3 w-60 h-60 bg-yellow-400/40 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="container-width relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-responsive-3xl font-tech font-black mb-6">
            <span className="holographic-text">DEVELOPMENT</span>
            <br />
            <span className="text-electric-blue">ROADMAP</span>
          </h2>

          <div className="voltage-line w-48 h-1 mx-auto mb-8"></div>

          <p className="text-responsive-lg text-gray-300 max-w-4xl mx-auto leading-relaxed">
            From breakthrough research to global deployment, our strategic roadmap 
            outlines the path to revolutionizing atmospheric water harvesting.
          </p>
        </motion.div>

        {/* Timeline visualization */}
        <TimelineVisualization />

        {/* Phase details */}
        <div className="space-y-8 mb-16">
          {roadmapPhases.map((phase) => (
            <PhaseCard
              key={phase.id}
              phase={phase}
              isActive={activePhase === phase.id}
              onToggle={() => togglePhase(phase.id)}
            />
          ))}
        </div>

        {/* Future innovations */}
        <FutureInnovations />

        {/* Call to action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="glass-card p-8 rounded-2xl">
            <h3 className="text-2xl font-bold holographic-text mb-4">
              Join the Revolution
            </h3>
            <p className="text-lg text-gray-300 mb-6 max-w-2xl mx-auto">
              Be part of the solution to global water scarcity. Partner with us 
              to bring ElectroFog technology to communities worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="glass-card px-8 py-3 text-lg font-semibold text-electric-green border-2 border-electric-green hover:bg-electric-green hover:text-deep-navy transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Partnership Opportunities
              </motion.button>
              <motion.button
                className="glass-morphism px-8 py-3 text-lg font-semibold text-white border border-gray-400 hover:border-electric-blue transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Our Team
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
