import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to home
      </Link>
      
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">About Us</h1>
        
        <div className="prose max-w-none">
          <p className="text-lg text-muted-foreground mb-6">
            Welcome to My Website, a modern web application built with cutting-edge technologies 
            and best practices. We're passionate about creating fast, secure, and user-friendly 
            web experiences.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4">Our Mission</h2>
          <p className="text-muted-foreground mb-6">
            To provide developers with a solid foundation for building modern web applications 
            using the latest tools and frameworks. We believe in the power of open-source 
            technology and community-driven development.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4">Technology Stack</h2>
          <div className="grid md:grid-cols-2 gap-6 my-6">
            <div>
              <h3 className="font-semibold mb-2">Frontend</h3>
              <ul className="text-muted-foreground space-y-1">
                <li>• Next.js 16 with App Router</li>
                <li>• React 19</li>
                <li>• TypeScript</li>
                <li>• Tailwind CSS</li>
                <li>• React Hook Form + Zod</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Backend & Database</h3>
              <ul className="text-muted-foreground space-y-1">
                <li>• Prisma ORM</li>
                <li>• PostgreSQL</li>
                <li>• NextAuth.js</li>
                <li>• bcrypt.js</li>
                <li>• API Routes</li>
              </ul>
            </div>
          </div>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4">Why Choose This Stack?</h2>
          <p className="text-muted-foreground mb-4">
            This technology stack provides:
          </p>
          <ul className="text-muted-foreground space-y-2 mb-6">
            <li><strong>Type Safety:</strong> End-to-end TypeScript integration with Zod validation</li>
            <li><strong>Performance:</strong> Server-side rendering and optimized builds</li>
            <li><strong>Developer Experience:</strong> Modern tooling and excellent DX</li>
            <li><strong>Scalability:</strong> Built for growth with Prisma and PostgreSQL</li>
            <li><strong>Security:</strong> Authentication, validation, and best practices</li>
          </ul>
          
          <div className="bg-muted p-6 rounded-lg mt-8">
            <h2 className="text-xl font-semibold mb-4">Get Started</h2>
            <p className="text-muted-foreground mb-4">
              Ready to build your next project? Explore our features or check out our blog 
              for tutorials and insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/blog">Read Our Blog</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}