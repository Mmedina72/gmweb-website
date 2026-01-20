'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, Users, Award, ArrowRight, Check, Mail } from 'lucide-react'

export function CTASection() {
  return (
    <section className="py-12 md:py-16 lg:py-24 relative overflow-hidden bg-gradient-to-br from-primary/10 via-accent/5 to-transparent">
      {/* Animated background elements */}
      <div className="absolute inset-0 gradient-bg opacity-10"></div>
      
      {/* Floating elements */}
      <motion.div
        className="absolute top-10 left-10 w-20 h-20 bg-primary/20 rounded-lg blur-xl"
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute bottom-20 right-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl"
        animate={{
          x: [0, -100, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 md:mb-6 leading-tight">
              It's time for less{' '}
              <span className="gradient-text">busy work</span> – more{' '}
              <span className="gradient-text">profitable work</span>.
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 md:mb-12 leading-relaxed max-w-2xl mx-auto">
              Sign up for our forever-free consultation. Try out our Premium plan with a free, 30-day trial. 
              No credit card required to get started.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 md:mb-12 max-w-4xl mx-auto"
          >
            {[
              { icon: Users, label: '500+', value: 'Happy Clients' },
              { icon: TrendingUp, label: '200%', value: 'Avg. Growth' },
              { icon: Award, label: '5★', value: 'Rating' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center glass rounded-xl p-6 border border-primary/20 hover:border-primary hover:bg-primary/10 transition-all"
              >
                <div className="w-12 h-12 mx-auto mb-3 gradient-bg rounded-xl flex items-center justify-center">
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
          >
            <Button variant="gradient" size="xl" className="group w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6">
              Start your project for free
              <motion.span
                className="inline-block"
                whileHover={{ x: 2 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 inline-block" />
              </motion.span>
            </Button>
            
            <Button variant="outline" size="xl" className="glass hover:bg-primary/10 w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6">
              Ask for a demo
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center text-sm text-muted-foreground"
          >
            {[
              { icon: Check, title: 'No credit card required', text: 'Get started instantly' },
              { icon: Check, title: 'Free 30-day trial', text: 'For all features' },
              { icon: Check, title: 'Cancel anytime', text: 'No commitments' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                className="text-center p-4 sm:p-6 glass rounded-xl border border-primary/20"
              >
                <item.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary mx-auto mb-2 sm:mb-3" />
                <div className="font-semibold text-foreground mb-1 text-sm sm:text-base">{item.title}</div>
                <div className="text-xs sm:text-sm text-muted-foreground">{item.text}</div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="text-center"
          >
            <div className="flex flex-col items-center space-y-4">
              <Badge variant="secondary" className="px-4 py-2 group cursor-pointer hover:scale-105 transition-transform">
                <Mail className="h-4 w-4 mr-2" />
                hello@webcraft.com
              </Badge>
              
              <p className="text-sm">
                Start your project with a free, no-obligation consultation 
                and discover how we can help your business grow.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
