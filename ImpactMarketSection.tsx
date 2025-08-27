import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Globe, Users, Heart, Truck, Building, Home, 
  MapPin, TrendingUp, Award, Target, Shield, 
  Droplets, Zap, DollarSign 
} from 'lucide-react'
import { useIntersectionObserver, useCountUp } from '@/hooks'

// Target markets data
const targetMarkets = [
  {
    id: 'rural',
    title: 'Rural Communities',
    icon: Home,
    color: 'text-electric-green',
    bgColor: 'bg-electric-green/20',
    borderColor: 'border-electric-green',
    description: 'Off-grid water solutions for remote areas',
    stats: { communities: 2500, people: 15000000 },
    benefits: [
      'Independent water supply',
      'Reduced infrastructure costs',
      'Improved health outcomes',
      'Economic development catalyst'
    ],
    deploymentSites: [
      { name: 'Rajasthan Villages', region: 'India', status: 'Pilot' },
      { name: 'Atacama Desert', region: 'Chile', status: 'Planned' },
      { name: 'Moroccan Atlas', region: 'Morocco', status: 'Research' }
    ]
  },
  {
    id: 'disaster',
    title: 'Disaster Relief',
    icon: Truck,
    color: 'text-red-400',
    bgColor: 'bg-red-400/20',
    borderColor: 'border-red-400',
    description: 'Rapid deployment for emergency water needs',
    stats: { deployments: 50, affected: 2000000 },
    benefits: [
      'Rapid deployment capability',
      'No infrastructure required',
      'Reliable operation in crisis',
      'Scalable relief capacity'
    ],
    deploymentSites: [
      { name: 'Hurricane Response', region: 'Caribbean', status: 'Ready' },
      { name: 'Wildfire Areas', region: 'California', status: 'Ready' },
      { name: 'Flood Recovery', region: 'Bangladesh', status: 'Planned' }
    ]
  },
  {
    id: 'industrial',
    title: 'Industrial Applications',
    icon: Building,
    color: 'text-electric-blue',
    bgColor: 'bg-electric-blue/20',
    borderColor: 'border-electric-blue',
    description: 'Commercial water harvesting for industry',
    stats: { facilities: 100, capacity: 50000 },
    benefits: [
      'Process water supply',
      'Reduced water costs',
      'Sustainability compliance',
      'Operational resilience'
    ],
    deploymentSites: [
      { name: 'Mining Operations', region: 'Australia', status: 'Pilot' },
      { name: 'Data Centers', region: 'Singapore', status: 'Planned' },
      { name: 'Manufacturing', region: 'Mexico', status: 'Research' }
    ]
  },
  {
    id: 'urban',
    title: 'Urban Integration',
    icon: Globe,
    color: 'text-electric-purple',
    bgColor: 'bg-electric-purple/20',
    borderColor: 'border-electric-purple',
    description: 'Smart city water infrastructure',
    stats: { cities: 25, population: 10000000 },
    benefits: [
      'Supplemental water supply',
      'Reduced municipal load',
      'Smart grid integration',
      'Environmental benefits'
    ],
    deploymentSites: [
      { name: 'Smart Buildings', region: 'Dubai', status: 'Pilot' },
      { name: 'Residential Towers', region: 'Mumbai', status: 'Planned' },
      { name: 'Campus Systems', region: 'California', status: 'Research' }
    ]
  }
]

// Global impact statistics
const globalImpact = [
  {
    icon: Users,
    label: 'People Served',
    value: 25000000,
    unit: '',
    color: 'text-electric-blue',
    format: (val: number) => `${(val / 1000000).toFixed(1)}M`
  },
  {
    icon: Droplets,
    label: 'Liters per Day',
    value: 500000000,
    unit: '',
    color: 'text-electric-green',
    format: (val: number) => `${(val / 1000000).toFixed(0)}M`
  },
  {
    icon: Globe,
    label: 'Countries',
    value: 45,
    unit: '',
    color: 'text-electric-purple',
    format: (val: number) => val.toString()
  },
  {
    icon: DollarSign,
    label: 'Economic Impact',
    value: 2500000000,
    unit: '',
    color: 'text-yellow-400',
    format: (val: number) => `$${(val / 1000000000).toFixed(1)}B`
  }
]

// Animated counter with custom formatting
function FormattedCounter({ 
  endValue, 
  formatter, 
  color,
  duration = 3000 
}: {
  endValue: number
  formatter: (val: number) => string
  color: string
  duration?: number
}) {
  const { currentValue, startAnimation } = useCountUp(endValue, duration)
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useIntersectionObserver(containerRef, { threshold: 0.5 })

  React.useEffect(() => {
    if (isInView) {
      startAnimation()
    }
  }, [isInView, startAnimation])

  return (
    <div ref={containerRef} className={`font-tech font-bold ${color}`}>
      {formatter(currentValue)}
    </div>
  )
}

// Impact statistics component
function ImpactStatistics() {
  const statsRef = useRef<HTMLDivElement>(null)
  const isInView = useIntersectionObserver(statsRef, { threshold: 0.3 })

  return (
    <div ref={statsRef} className="glass-card p-8 rounded-2xl mb-16">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <h3 className="text-3xl font-bold holographic-text mb-4">
          Global Impact Projection
        </h3>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          ElectroFog's revolutionary technology has the potential to transform 
          water access for millions worldwide.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {globalImpact.map((stat, index) => (
          <motion.div
            key={stat.label}
            className="text-center p-6 glass-morphism rounded-xl relative overflow-hidden group"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            whileHover={{ scale: 1.05, y: -10 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-current/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <motion.div
              className={`${stat.color} mb-4 flex justify-center`}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <stat.icon className="w-10 h-10" />
            </motion.div>

            <div className={`text-3xl font-bold font-tech mb-2 ${stat.color}`}>
              <FormattedCounter 
                endValue={stat.value}
                formatter={stat.format}
                color={stat.color}
              />
            </div>

            <h4 className="text-lg font-semibold text-white">{stat.label}</h4>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// Market segment card component
function MarketCard({ market, isActive, onToggle }: {
  market: typeof targetMarkets[0]
  isActive: boolean
  onToggle: () => void
}) {
  return (
    <motion.div
      className={`glass-card p-6 rounded-2xl border-2 ${market.borderColor} relative overflow-hidden cursor-pointer`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02, y: -5 }}
      onClick={onToggle}
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 ${market.bgColor} opacity-0 ${
        isActive ? 'opacity-100' : ''
      } transition-opacity duration-500`}></div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <motion.div
              className={`${market.color} p-3 rounded-lg bg-current/20`}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <market.icon className="w-8 h-8" />
            </motion.div>
            <div>
              <h3 className="text-xl font-bold text-white">{market.title}</h3>
              <p className="text-gray-300">{market.description}</p>
            </div>
          </div>

          <motion.div
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              isActive ? 'bg-electric-green text-deep-navy' : 'bg-gray-700 text-gray-300'
            }`}
            whileHover={{ scale: 1.1 }}
          >
            {isActive ? 'ACTIVE' : 'VIEW'}
          </motion.div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {Object.entries(market.stats).map(([key, value]) => (
            <div key={key} className="text-center p-3 bg-gray-800/50 rounded-lg">
              <div className={`text-lg font-bold font-tech ${market.color}`}>
                {typeof value === 'number' ? value.toLocaleString() : value}
              </div>
              <div className="text-xs text-gray-400 capitalize">{key}</div>
            </div>
          ))}
        </div>

        {/* Expanded content */}
        {isActive && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Benefits */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
                <Award className="w-5 h-5 mr-2" />
                Key Benefits
              </h4>
              <div className="space-y-2">
                {market.benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className={`w-2 h-2 rounded-full ${market.color.replace('text-', 'bg-')}`}></div>
                    <span className="text-gray-300">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Deployment sites */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                Deployment Sites
              </h4>
              <div className="space-y-3">
                {market.deploymentSites.map((site, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg">
                    <div>
                      <div className="font-medium text-white">{site.name}</div>
                      <div className="text-sm text-gray-400">{site.region}</div>
                    </div>
                    <div className={`px-2 py-1 rounded text-xs font-semibold ${
                      site.status === 'Pilot' ? 'bg-electric-green/20 text-electric-green' :
                      site.status === 'Planned' ? 'bg-electric-blue/20 text-electric-blue' :
                      'bg-yellow-400/20 text-yellow-400'
                    }`}>
                      {site.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

// Social impact component
function SocialImpact() {
  const impactRef = useRef<HTMLDivElement>(null)
  const isInView = useIntersectionObserver(impactRef, { threshold: 0.3 })

  const socialBenefits = [
    {
      icon: Heart,
      title: 'Health Improvement',
      description: 'Clean water access reduces waterborne diseases by 85%',
      impact: '2.3M lives saved annually',
      color: 'text-red-400'
    },
    {
      icon: Users,
      title: 'Community Empowerment',
      description: 'Local ownership and maintenance create sustainable jobs',
      impact: '150K jobs created',
      color: 'text-electric-green'
    },
    {
      icon: TrendingUp,
      title: 'Economic Growth',
      description: 'Reliable water supply enables agriculture and industry',
      impact: '$2.5B economic boost',
      color: 'text-electric-blue'
    },
    {
      icon: Shield,
      title: 'Climate Resilience',
      description: 'Drought-resistant technology ensures water security',
      impact: '90% reliability in crisis',
      color: 'text-electric-purple'
    }
  ]

  return (
    <div ref={impactRef} className="py-16">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <h3 className="text-3xl font-bold holographic-text mb-4">
          Social & Environmental Impact
        </h3>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Beyond water production, ElectroFog creates lasting positive change 
          in communities worldwide.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {socialBenefits.map((benefit, index) => (
          <motion.div
            key={benefit.title}
            className="glass-card p-6 text-center relative overflow-hidden group"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            whileHover={{ scale: 1.05, y: -10 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-current/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <motion.div
              className={`${benefit.color} mb-4 flex justify-center`}
              whileHover={{ scale: 1.2 }}
              transition={{ duration: 0.3 }}
            >
              <benefit.icon className="w-10 h-10" />
            </motion.div>

            <h4 className="text-lg font-bold text-white mb-3">{benefit.title}</h4>
            <p className="text-sm text-gray-300 mb-4">{benefit.description}</p>
            <div className={`text-lg font-bold font-tech ${benefit.color}`}>
              {benefit.impact}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// Main Impact & Market section
export default function ImpactMarketSection() {
  const [activeMarket, setActiveMarket] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const toggleMarket = (id: string) => {
    setActiveMarket(activeMarket === id ? null : id)
  }

  return (
    <section 
      ref={sectionRef} 
      id="impact-market" 
      className="section-padding bg-gradient-to-br from-deep-navy via-charcoal to-dark-slate relative overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-electric-blue/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 left-1/4 w-64 h-64 bg-electric-green/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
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
            <span className="holographic-text">GLOBAL IMPACT</span>
            <br />
            <span className="text-electric-blue">& MARKET REACH</span>
          </h2>

          <div className="voltage-line w-56 h-1 mx-auto mb-8"></div>

          <p className="text-responsive-lg text-gray-300 max-w-4xl mx-auto leading-relaxed">
            ElectroFog technology addresses critical water challenges across diverse 
            markets, creating sustainable solutions that transform communities and ecosystems.
          </p>
        </motion.div>

        {/* Impact statistics */}
        <ImpactStatistics />

        {/* Target markets */}
        <div className="space-y-8 mb-16">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold holographic-text mb-4">
              Target Markets
            </h3>
            <p className="text-lg text-gray-300">
              Strategic deployment across four key market segments
            </p>
          </motion.div>

          {targetMarkets.map((market) => (
            <MarketCard
              key={market.id}
              market={market}
              isActive={activeMarket === market.id}
              onToggle={() => toggleMarket(market.id)}
            />
          ))}
        </div>

        {/* Social impact */}
        <SocialImpact />

        {/* Call to action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.button
            className="glass-card px-12 py-4 text-xl font-semibold text-electric-purple border-2 border-electric-purple hover:bg-electric-purple hover:text-deep-navy transition-all duration-300 electric-border"
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(138, 43, 226, 0.5)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('roadmap')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Target className="inline w-6 h-6 mr-3" />
            View Development Roadmap
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
