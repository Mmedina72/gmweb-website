'use client'

import { motion } from 'framer-motion'
import { Calendar, Monitor, Zap, Plug } from 'lucide-react'

const features = [
  {
    icon: Calendar,
    title: "Quick Launch Timeline",
    description: "Our most popular feature. Get your small business website live in 2-4 weeks with clear milestones and regular updates.",
    highlight: "Most Popular"
  },
  {
    icon: Monitor,
    title: "Mobile-First Design",
    description: "Your website works perfectly on any device. Most small business customers browse on phones, so we design mobile-first for maximum impact.",
    highlight: null
  },
  {
    icon: Zap,
    title: "SEO Built-In",
    description: "Every website includes SEO optimization so you get found on Google. No extra fees, no complicated setup—just results.",
    highlight: null
  },
  {
    icon: Plug,
    title: "Easy Integrations",
    description: "Connect your website to tools you already use: Google Analytics, Facebook, Instagram, booking systems, and payment processors.",
    highlight: null
  }
]

export function FeaturesSection() {
  return (
    <section className="py-12 md:py-16 lg:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-12 lg:mb-16 max-w-3xl mx-auto px-4"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 leading-tight">
            The web design service that achieves{' '}
            <span className="gradient-text">100% client satisfaction</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
            Web design for small businesses shouldn't be complicated or expensive. That's why we built our process differently—simple, affordable, and effective.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Side - Features List */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6 md:space-y-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg sm:text-xl font-semibold text-foreground">{feature.title}</h3>
                    {feature.highlight && (
                      <span className="text-xs font-semibold px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                        {feature.highlight}
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right Side - UI Mockups */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Mobile Mockup */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-card rounded-2xl p-4 border border-primary/20 shadow-xl"
              >
                <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-sm font-semibold text-foreground">Your Website</div>
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-primary/40"></div>
                      <div className="w-2 h-2 rounded-full bg-primary/40"></div>
                      <div className="w-2 h-2 rounded-full bg-primary/40"></div>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="h-4 bg-primary/30 rounded w-full"></div>
                    <div className="h-4 bg-primary/20 rounded w-3/4"></div>
                    <div className="h-4 bg-primary/30 rounded w-5/6"></div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    <div className="bg-primary/20 rounded-lg p-2">
                      <div className="h-6 bg-primary/40 rounded mb-1"></div>
                      <div className="h-2 bg-primary/30 rounded w-2/3"></div>
                    </div>
                    <div className="bg-accent/20 rounded-lg p-2">
                      <div className="h-6 bg-accent/40 rounded mb-1"></div>
                      <div className="h-2 bg-accent/30 rounded w-2/3"></div>
                    </div>
                  </div>
                  
                  <div className="mt-3 text-xs text-muted-foreground text-center">
                    Mobile View
                  </div>
                </div>
              </motion.div>

              {/* Desktop Mockup */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bg-card rounded-2xl p-4 border border-primary/20 shadow-xl"
              >
                <div className="bg-gradient-to-br from-accent/20 to-primary/20 rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-sm font-semibold text-foreground">Desktop View</div>
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-accent/40"></div>
                      <div className="w-2 h-2 rounded-full bg-accent/40"></div>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-4">
                    <div className="h-6 bg-primary/30 rounded w-full"></div>
                    <div className="h-4 bg-accent/30 rounded w-4/5"></div>
                    <div className="h-4 bg-primary/20 rounded w-3/4"></div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <div className="h-12 bg-primary/20 rounded"></div>
                    <div className="h-12 bg-accent/20 rounded"></div>
                    <div className="h-12 bg-primary/20 rounded"></div>
                  </div>
                  
                  <div className="mt-3 text-xs text-muted-foreground text-center">
                    Desktop Layout
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

