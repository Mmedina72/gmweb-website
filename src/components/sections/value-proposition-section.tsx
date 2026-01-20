'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp, DollarSign, Target, Users, BarChart3 } from 'lucide-react'

const valueProps = [
  {
    icon: TrendingUp,
    title: "Attract more customers",
    description: "Get found online with a professional website that brings new customers to your small business."
  },
  {
    icon: DollarSign,
    title: "Increase revenue",
    description: "Turn website visitors into paying customers with optimized design and clear calls-to-action."
  },
  {
    icon: Target,
    title: "Build credibility",
    description: "A professional website makes your small business look established and trustworthy."
  },
  {
    icon: Users,
    title: "Reach local customers",
    description: "Get found by people searching for your services in your area with local SEO optimization."
  },
  {
    icon: BarChart3,
    title: "Grow your business",
    description: "Scale your small business online with a website that grows with you."
  }
]

const benefits = [
  {
    title: "Increase online visibility and revenue",
    points: [
      "Get found on Google with built-in SEO so local customers can discover your business",
      "See real results with websites that convert visitors into customers and increase sales"
    ],
    stat: "Average 150% increase in online inquiries",
    testimonial: "WebCraft helped our small business get online and start attracting customers. Our website pays for itself with all the new business it brings in.",
    author: "Sarah Johnson, Owner at Johnson's Bakery"
  }
]

export function ValuePropositionSection() {
  return (
    <section className="py-12 md:py-16 lg:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-primary/5 to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-12 lg:mb-16 px-4"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 leading-tight">
            Boost your small business{' '}
            <span className="gradient-text">growth, revenue, and online presence</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Get a professional website designed specifically for small businesses. Attract customers, build credibility, and increase revenue—all without breaking the bank.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 mb-12 md:mb-16 lg:mb-20">
          {valueProps.map((prop, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="h-full glass border-primary/20 hover:border-primary/40 transition-all text-center">
                <CardHeader>
                  <div className="w-12 h-12 mx-auto mb-4 gradient-bg rounded-xl flex items-center justify-center">
                    <prop.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">{prop.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{prop.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {benefits.map((benefit, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-4xl mx-auto"
          >
            <Card className="glass border-primary/20">
              <CardContent className="p-4 sm:p-6 md:p-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 md:mb-6">{benefit.title}</h3>
                <ul className="space-y-4 mb-8">
                  {benefit.points.map((point, pointIndex) => (
                    <li key={pointIndex} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <TrendingUp className="h-3 w-3 text-primary" />
                      </div>
                      <span className="text-muted-foreground">{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-primary/10 pt-6">
                  <div className="text-lg font-semibold gradient-text mb-2">{benefit.stat}</div>
                  <p className="text-muted-foreground italic">"{benefit.testimonial}"</p>
                  <p className="text-sm text-muted-foreground mt-2">— {benefit.author}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

