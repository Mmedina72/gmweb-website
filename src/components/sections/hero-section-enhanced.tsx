'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight, Play, TrendingUp, Users, BarChart3, Calendar, Cloud, Settings, FileText, Folder, Bell, Zap } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-primary/5 to-accent/5 py-12 md:py-0">
      {/* Deep purple gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent"></div>
      
      {/* Abstract glowing shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="container mx-auto px-4 z-10 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Column - Headline and CTAs */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 md:mb-6 leading-tight text-foreground"
              >
                Where <span className="gradient-text">businesses</span> and{' '}
                <span className="gradient-text">growth</span> meet.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground mb-6 md:mb-8 leading-relaxed"
              >
                Professional web design for small businesses. Get a custom website that attracts customers, builds credibility, and increases revenue—all at an affordable price.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 mb-12"
              >
                <Button variant="gradient" size="xl" className="group text-base sm:text-lg w-full sm:w-auto px-6 sm:px-8 py-5 sm:py-6">
                  Start your project for free
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                
                <Button variant="outline" size="xl" className="text-base sm:text-lg w-full sm:w-auto px-6 sm:px-8 py-5 sm:py-6 glass border-primary/30 hover:bg-primary/10">
                  <Play className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                  See how it works
                </Button>
              </motion.div>

              {/* Integration Icons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="mb-8"
              >
                <div className="flex flex-wrap gap-4 items-center mb-4">
                  {[Calendar, Cloud, Settings, FileText, Folder, Bell, Zap].map((Icon, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.9 + index * 0.05 }}
                      whileHover={{ scale: 1.1 }}
                      className="w-10 h-10 rounded-lg bg-card/50 border border-primary/20 flex items-center justify-center text-primary/70 hover:text-primary hover:border-primary/40 transition-all"
                    >
                      <Icon className="h-5 w-5" />
                    </motion.div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">50+</span> Integrations available
                </p>
              </motion.div>
            </motion.div>

            {/* Right Column - Dashboard Mockups */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-4 md:space-y-6 mt-8 lg:mt-0"
            >
              {/* Website Analytics Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="bg-card rounded-xl md:rounded-2xl p-4 md:p-6 border border-primary/20 shadow-xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground">Website Performance</h3>
                  <div className="flex gap-2 text-xs">
                    <span className="px-2 py-1 rounded bg-primary/10 text-primary">Visitors</span>
                    <span className="px-2 py-1 rounded bg-muted text-muted-foreground">Leads</span>
                  </div>
                </div>
                
                {/* Simple Bar Chart Mockup */}
                <div className="h-32 mb-4 flex items-end gap-2">
                  {[4, 6, 8, 7, 9, 6, 8].map((height, index) => (
                    <motion.div
                      key={index}
                      initial={{ height: 0 }}
                      animate={{ height: `${height * 10}%` }}
                      transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                      className="flex-1 rounded-t"
                    >
                      <div className="h-full bg-gradient-to-t from-primary to-accent rounded-t"></div>
                      <div className="h-1/3 bg-primary/40 rounded-b"></div>
                    </motion.div>
                  ))}
                </div>
                
                <div className="border-t border-primary/10 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-foreground">This Month</span>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-foreground">+45%</div>
                      <div className="text-xs text-muted-foreground">More inquiries</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Customer Reviews Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="bg-card rounded-xl md:rounded-2xl p-4 md:p-6 border border-primary/20 shadow-xl"
              >
                <h3 className="font-semibold text-foreground mb-4">Recent Customer Reviews</h3>
                
                <div className="mb-4">
                  <p className="text-xs text-muted-foreground mb-3">TOP RATED THIS MONTH</p>
                  <div className="flex gap-4">
                    {[
                      { name: 'Sarah', rating: '5★' },
                      { name: 'Mike', rating: '5★' },
                      { name: 'Emma', rating: '5★' }
                    ].map((customer, index) => (
                      <div key={index} className="text-center">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent mx-auto mb-2 flex items-center justify-center text-white font-semibold">
                          {customer.name[0]}
                        </div>
                        <div className="text-xs font-medium text-foreground">{customer.name}</div>
                        <div className="text-xs text-primary font-semibold">{customer.rating}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-primary/10 pt-4 space-y-3">
                  {[
                    { business: "Johnson's Bakery", review: 'Amazing website!', result: '+200% orders' },
                    { business: 'Auto Repair', review: 'Great design!', result: '+150% leads' },
                    { business: 'Photography', review: 'Love it!', result: '+300% inquiries' }
                  ].map((entry, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.9 + index * 0.1 }}
                      className="flex items-center justify-between text-sm"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold text-xs">
                          {entry.business[0]}
                        </div>
                        <div>
                          <div className="text-foreground font-medium">{entry.business}</div>
                          <div className="text-xs text-muted-foreground">{entry.review}</div>
                        </div>
                      </div>
                      <span className="text-primary font-semibold text-xs">{entry.result}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Integration Logos */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="mt-12 md:mt-16 pt-6 md:pt-8 border-t border-primary/10"
          >
                <p className="text-center text-sm text-muted-foreground mb-6">Works with tools small businesses use</p>
                <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-8 opacity-60">
                  {['Google Business', 'Facebook', 'Instagram', 'Square', 'PayPal', 'Mailchimp', 'Booking Systems'].map((name, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 1.1 + index * 0.05 }}
                      className="text-foreground/40 font-semibold text-sm hover:text-foreground/60 transition-colors"
                    >
                      {name}
                    </motion.div>
                  ))}
                </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
