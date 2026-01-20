'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Shield, BarChart3, Headphones, Award } from 'lucide-react'

const enterpriseFeatures = [
  {
    icon: Shield,
    title: "Web design without the hassle",
    description: "Our streamlined process means no endless revisions or complicated tech talk — just professional websites that work for your small business."
  },
  {
    icon: BarChart3,
    title: "Track your website's success",
    description: "See how your website is performing with easy-to-understand analytics. Know exactly how many visitors become customers."
  },
  {
    icon: Headphones,
    title: "Fast help when you need it",
    description: "Small business owners get priority support. We're here to help you launch your website and answer any questions along the way."
  },
  {
    icon: Award,
    title: "Secure and reliable hosting",
    description: "Your website stays online 24/7 with secure hosting included. No technical headaches—just a website that works."
  }
]

export function EnterpriseSection() {
  return (
    <section className="py-12 md:py-16 lg:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-12 lg:mb-16 px-4"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 leading-tight">
            Professional solutions to{' '}
            <span className="gradient-text">grow your small business online</span> with ease
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 md:mb-12 lg:mb-16">
          {enterpriseFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="h-full glass border-primary/20 hover:border-primary/40 transition-all">
                <CardHeader>
                  <div className="w-12 h-12 mb-4 gradient-bg rounded-xl flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg mb-2">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gradient" size="lg">
              Get Your Free Quote
            </Button>
            <Button variant="outline" size="lg" className="glass">
              See Our Work
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

