'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Check, Zap, Star } from 'lucide-react'

const plans = [
  {
    name: "Starter",
    price: "$999",
    period: "one-time",
    description: "Perfect for small businesses needing a professional online presence",
    features: [
      "Custom 5-page website",
      "Mobile-responsive design",
      "Contact form integration",
      "Basic SEO setup",
      "Social media links",
      "1 year hosting included",
      "30-day warranty",
      "Email support"
    ],
    popular: false,
    cta: "Get Started"
  },
  {
    name: "Professional", 
    price: "$1,999",
    period: "one-time",
    description: "Ideal for growing businesses wanting to stand out online",
    features: [
      "Custom 10-page website",
      "Advanced responsive design",
      "Lead capture forms",
      "Advanced SEO optimization",
      "Google Analytics setup",
      "Blog/news section",
      "Photo gallery",
      "2 years hosting included",
      "90-day warranty",
      "Priority email & phone support"
    ],
    popular: true,
    cta: "Most Popular"
  },
  {
    name: "E-commerce",
    price: "$3,999", 
    period: "one-time",
    description: "Complete online store for businesses ready to sell products",
    features: [
      "Full e-commerce website",
      "Product catalog (up to 100 products)",
      "Shopping cart & checkout",
      "Payment gateway integration",
      "Inventory management",
      "Customer accounts",
      "Order tracking system",
      "Advanced SEO & marketing",
      "3 years hosting included",
      "6-month warranty",
      "24/7 priority support",
      "Monthly maintenance (1 year)"
    ],
    popular: false,
    cta: "Start Selling"
  }
]

const addOns = [
    { name: "Additional pages", price: "$150 each" },
    { name: "Logo design", price: "$299" },
    { name: "Content writing", price: "$75 per page" },
    { name: "Ongoing SEO", price: "$299/month" },
    { name: "Monthly maintenance", price: "$99/month" }
]

export function PricingSection() {
  return (
    <section className="py-12 md:py-16 lg:py-24 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/10 to-transparent pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-12 lg:mb-16 px-4"
        >
          <span className="text-primary font-semibold mb-4 block">Pricing Plans</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 leading-tight">
            Transparent <span className="gradient-text">One-Time Pricing</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 md:mb-12 lg:mb-16 max-w-3xl mx-auto leading-relaxed">
            No hidden fees, no monthly subscriptions (unless you want maintenance). 
            Just professional websites that deliver real results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 md:mb-12 lg:mb-16 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                y: -10, 
                scale: 1.02,
                transition: { duration: 0.3, type: "spring", stiffness: 400 }
              }}
            >
              <Card className={`h-full relative ${plan.popular ? 'ring-2 ring-primary ring-offset-4' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <Badge variant="default" className="px-4 py-1 gradient-bg text-white font-semibold flex items-center gap-2">
                      <Star className="h-4 w-4" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-6">
                  <div className="text-center mb-4">
                    <span className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text">{plan.price}</span>
                    <span className="text-muted-foreground ml-2 text-base sm:text-lg">{plan.period}</span>
                  </div>
                  <CardTitle className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">{plan.name}</CardTitle>
                  <CardDescription className="leading-relaxed text-sm sm:text-base">
                    {plan.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <motion.li
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 + featureIndex * 0.1 }}
                        className="flex items-start space-x-3"
                      >
                        <div className="w-5 h-5 rounded-full bg-primary/20 flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-primary flex-shrink-0" />
                        </div>
                        <span className="text-sm text-foreground">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                  
                  <Button 
                    variant={plan.popular ? "gradient" : "outline"} 
                    size="lg"
                    className="w-full group hover:scale-105 transition-transform"
                  >
                    {plan.cta}
                    <Zap className="ml-2 h-4 w-4 inline-block group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Add-ons Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass rounded-2xl p-8 border border-primary/20">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center justify-center gap-3">
                <Badge variant="secondary" className="px-3 py-1">
                  Optional
                </Badge>
                Add-on Services
              </h3>
              <p className="text-muted-foreground mb-6">
                Enhance your website with additional professional services.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {addOns.map((addOn, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="flex justify-between items-center p-4 rounded-lg bg-card/50 border border-primary/10 hover:border-primary hover:bg-primary/10 transition-all"
                >
                  <div>
                    <div className="font-medium text-foreground">{addOn.name}</div>
                    <div className="text-sm text-muted-foreground">{addOn.price}</div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="text-center mt-8">
              <Button variant="outline" size="lg" className="group">
                Get Custom Quote
                <Zap className="ml-2 h-4 w-4 inline-block group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
