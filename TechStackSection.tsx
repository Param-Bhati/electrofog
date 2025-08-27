import React, { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Battery, Cpu, Zap, Droplets, Sun, Settings, 
  Thermometer, Shield, Gauge, Radio, ChevronRight, 
  Info, ExternalLink 
} from 'lucide-react'
import { useIntersectionObserver } from '@/hooks'

// Tech stack subsystems data
const techSubsystems = [
  {
    id: 'power-control',
    title: 'Power & Control Subsystem',
    icon: Battery,
    color: 'text-yellow-400',
    bgGradient: 'from-yellow-400/20',
    borderColor: 'border-yellow-400',
    description: 'Intelligent power management and control systems',
    components: [
      {
        name: '100W Solar Panel',
        specs: 'Monocrystalline silicon, weather-resistant',
        function: 'Primary renewable energy source'
      },
      {
        name: '12V Rechargeable Battery',
        specs: 'Deep cycle, maintenance-free',
        function: 'Energy storage for continuous operation'
      },
      {
        name: '555 Timer Circuit',
        specs: '1kHz frequency, 20% duty cycle',
        function: 'Pulse generation for efficiency optimization'
      },
      {
        name: 'MOSFET Switch (IRFZ44N)',
        specs: '55V, 49A, low RDS(on)',
        function: 'High-voltage pulse control'
      },
      {
        name: 'Charge Controller',
        specs: 'PWM/MPPT with load control',
        function: 'Battery protection and optimization'
      }
    ],
    advantages: [
      'Solar-powered operation',
      'Intelligent power management',
      'Field-replaceable components',
      'Low maintenance requirements'
    ]
  },
  {
    id: 'ionization',
    title: 'Electrostatic Ionization Subsystem',
    icon: Zap,
    color: 'text-electric-purple',
    bgGradient: 'from-electric-purple/20',
    borderColor: 'border-electric-purple',
    description: 'High-voltage electrostatic field generation',
    components: [
      {
        name: 'Cockcroft-Walton HV Module',
        specs: '12V DC to 20kV DC conversion',
        function: 'Safe high-voltage generation'
      },
      {
        name: 'Ion Wires',
        specs: 'Copper/Nichrome 0.2-0.4mm diameter',
        function: 'Electrostatic field emission points'
      },
      {
        name: 'Wire Suspension System',
        specs: '20cm above collection mesh',
        function: 'Optimal field geometry'
      },
      {
        name: 'HV Insulation',
        specs: 'Weather-resistant, safety-rated',
        function: 'Personnel and equipment protection'
      },
      {
        name: 'Current Limiting',
        specs: '<2mA maximum current',
        function: 'Safety compliance and efficiency'
      }
    ],
    advantages: [
      'Low current, high safety',
      'Pulsed operation efficiency',
      'Weather-resistant design',
      'Maintenance-friendly access'
    ]
  },
  {
    id: 'collection',
    title: 'Collection & Condensation Subsystem',
    icon: Droplets,
    color: 'text-electric-blue',
    bgGradient: 'from-electric-blue/20',
    borderColor: 'border-electric-blue',
    description: 'Advanced water collection and drainage systems',
    components: [
      {
        name: 'SS304 Collection Mesh',
        specs: '1mm spacing, food-grade stainless steel',
        function: 'Droplet collection surface'
      },
      {
        name: 'Hydrophobic Coating',
        specs: 'Spray-applied water-repelling treatment',
        function: 'Enhanced water shedding'
      },
      {
        name: 'Sloped Design',
        specs: '10-15° angle for gravity drainage',
        function: 'Efficient water flow'
      },
      {
        name: 'PVC Collection Trough',
        specs: 'UV-resistant, food-grade material',
        function: 'Water channeling and collection'
      },
      {
        name: 'Storage Container',
        specs: 'Food-grade plastic with level indicator',
        function: 'Clean water storage'
      }
    ],
    advantages: [
      'Food-grade materials',
      'Self-cleaning surface',
      'Gravity-fed system',
      'Minimal maintenance'
    ]
  },
  {
    id: 'cooling',
    title: 'Cooling Subsystem',
    icon: Thermometer,
    color: 'text-electric-green',
    bgGradient: 'from-electric-green/20',
    borderColor: 'border-electric-green',
    description: 'Passive and active cooling optimization',
    components: [
      {
        name: 'Radiative Cooling Surface',
        specs: 'Mesh exposed to night sky',
        function: 'Passive temperature reduction'
      },
      {
        name: 'Reflective Insulation',
        specs: 'Radiant barrier behind mesh',
        function: 'Heat reflection and insulation'
      },
      {
        name: 'Ventilation Design',
        specs: 'Natural airflow optimization',
        function: 'Heat dissipation enhancement'
      },
      {
        name: 'Optional Peltier Module',
        specs: 'Thermoelectric cooling for testing',
        function: 'Controlled temperature testing'
      },
      {
        name: 'Temperature Monitoring',
        specs: 'Digital sensors with logging',
        function: 'Performance optimization data'
      }
    ],
    advantages: [
      'Zero energy passive cooling',
      'Enhanced condensation',
      'Weather adaptive',
      'Performance monitoring'
    ]
  }
]

// Component detail card
function ComponentCard({ component }: { component: any }) {
  return (
    <motion.div
      className="glass-card p-4 mb-3 border-l-4 border-electric-blue/50"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.02, x: 5 }}
    >
      <h5 className="font-semibold text-white mb-2">{component.name}</h5>
      <p className="text-sm text-gray-300 mb-2">{component.specs}</p>
      <p className="text-sm text-electric-blue">{component.function}</p>
    </motion.div>
  )
}

// Subsystem card component
function SubsystemCard({ 
  subsystem, 
  isActive, 
  onToggle 
}: { 
  subsystem: typeof techSubsystems[0]
  isActive: boolean
  onToggle: () => void 
}) {
  return (
    <motion.div
      className={`glass-card p-6 rounded-2xl border-2 ${subsystem.borderColor} relative overflow-hidden cursor-pointer`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02, y: -5 }}
      onClick={onToggle}
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${subsystem.bgGradient} to-transparent opacity-0 ${
        isActive ? 'opacity-30' : ''
      } transition-opacity duration-500`}></div>

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <motion.div
            className={`${subsystem.color} p-3 rounded-lg bg-current/10`}
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <subsystem.icon className="w-8 h-8" />
          </motion.div>
          <div>
            <h3 className="text-xl font-bold text-white">{subsystem.title}</h3>
            <p className="text-gray-300">{subsystem.description}</p>
          </div>
        </div>

        <motion.div
          animate={{ rotate: isActive ? 90 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronRight className="w-6 h-6 text-gray-400" />
        </motion.div>
      </div>

      {/* Expanded content */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10"
          >
            <div className="grid lg:grid-cols-2 gap-6 mt-6">
              {/* Components */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <Settings className="w-5 h-5 mr-2" />
                  Components
                </h4>
                <div className="space-y-3">
                  {subsystem.components.map((component, index) => (
                    <ComponentCard key={index} component={component} />
                  ))}
                </div>
              </div>

              {/* Advantages */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  Key Advantages
                </h4>
                <div className="space-y-3">
                  {subsystem.advantages.map((advantage, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className={`w-2 h-2 rounded-full ${subsystem.color.replace('text-', 'bg-')}`}></div>
                      <span className="text-gray-300">{advantage}</span>
                    </motion.div>
                  ))}
                </div>

                {/* System diagram reference */}
                <div className="mt-6 p-4 bg-gray-800/50 rounded-lg">
                  <h5 className="font-semibold text-white mb-2 flex items-center">
                    <Info className="w-4 h-4 mr-2" />
                    System Integration
                  </h5>
                  <p className="text-sm text-gray-400 mb-3">
                    This subsystem integrates with ElectroFog's modular architecture for optimal performance.
                  </p>
                  <button className="text-sm text-electric-blue hover:text-electric-green transition-colors flex items-center">
                    View System Diagram
                    <ExternalLink className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// System overview component
function SystemOverview() {
  const overviewRef = useRef<HTMLDivElement>(null)
  const isInView = useIntersectionObserver(overviewRef, { threshold: 0.3 })

  const systemStats = [
    { label: 'Total Components', value: 20, icon: Settings },
    { label: 'Power Efficiency', value: 95, icon: Battery, unit: '%' },
    { label: 'System Reliability', value: 99.9, icon: Shield, unit: '%' },
    { label: 'Maintenance Interval', value: 6, icon: Gauge, unit: 'months' }
  ]

  return (
    <div ref={overviewRef} className="glass-card p-8 rounded-2xl mb-12">
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <h3 className="text-2xl font-bold holographic-text mb-4">
          Integrated System Architecture
        </h3>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto">
          Four specialized subsystems work in perfect harmony to deliver 
          unprecedented atmospheric water harvesting performance.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {systemStats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className="text-center p-6 glass-morphism rounded-xl"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
          >
            <stat.icon className="w-8 h-8 mx-auto mb-3 text-electric-blue" />
            <div className="text-2xl font-bold font-tech text-white mb-2">
              {stat.value}{stat.unit || ''}
            </div>
            <div className="text-sm text-gray-400">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// System diagram component
function SystemDiagramSection() {
  return (
    <motion.div
      className="glass-card p-8 rounded-2xl mt-12"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h3 className="text-2xl font-bold text-center mb-8 holographic-text">
        System Diagram
      </h3>

      <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800">
        <img
          src="/assets/images/system-diagram.png"
          alt="ElectroFog System Diagram"
          className="w-full h-auto electric-glow"
        />

        {/* Overlay information */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4">
          <div className="glass-card p-4 rounded-lg">
            <h4 className="font-semibold text-white mb-2">Complete System Layout</h4>
            <p className="text-sm text-gray-300">
              Detailed technical diagram showing component placement, 
              electrical connections, and operational flow.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Main Tech Stack section
export default function TechStackSection() {
  const [activeSubsystem, setActiveSubsystem] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const toggleSubsystem = (id: string) => {
    setActiveSubsystem(activeSubsystem === id ? null : id)
  }

  return (
    <section 
      ref={sectionRef} 
      id="tech-stack" 
      className="section-padding bg-gradient-to-br from-charcoal via-dark-slate to-deep-navy relative overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-electric-green/40 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-electric-purple/40 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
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
            <span className="holographic-text">TECHNICAL</span>
            <br />
            <span className="text-electric-blue">ARCHITECTURE</span>
          </h2>

          <div className="voltage-line w-64 h-1 mx-auto mb-8"></div>

          <p className="text-responsive-lg text-gray-300 max-w-4xl mx-auto leading-relaxed">
            ElectroFog's modular design combines four specialized subsystems, 
            each engineered for optimal performance, reliability, and maintainability.
          </p>
        </motion.div>

        {/* System overview */}
        <SystemOverview />

        {/* Subsystem cards */}
        <div className="space-y-8">
          {techSubsystems.map((subsystem) => (
            <SubsystemCard
              key={subsystem.id}
              subsystem={subsystem}
              isActive={activeSubsystem === subsystem.id}
              onToggle={() => toggleSubsystem(subsystem.id)}
            />
          ))}
        </div>

        {/* System diagram */}
        <SystemDiagramSection />

        {/* Call to action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.button
            className="glass-card px-12 py-4 text-xl font-semibold text-electric-green border-2 border-electric-green hover:bg-electric-green hover:text-deep-navy transition-all duration-300 electric-border"
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 255, 136, 0.5)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('impact-market')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Radio className="inline w-6 h-6 mr-3" />
            Explore Market Impact
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
