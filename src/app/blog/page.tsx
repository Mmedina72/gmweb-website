export default function BlogPage() {
  const posts = [
    {
      id: 1,
      title: "Getting Started with Next.js 16",
      excerpt: "Learn the latest features and best practices for building modern web applications with Next.js 16.",
      date: "2026-01-03",
      author: "Developer",
      slug: "getting-started-nextjs-16"
    },
    {
      id: 2,
      title: "Type-Safe Forms with React Hook Form and Zod",
      excerpt: "Discover how to build type-safe forms with React Hook Form and Zod validation in your Next.js applications.",
      date: "2026-01-02",
      author: "Developer",
      slug: "type-safe-forms-react-hook-form-zod"
    },
    {
      id: 3,
      title: "Database Management with Prisma",
      excerpt: "A comprehensive guide to using Prisma ORM for database operations in modern web applications.",
      date: "2026-01-01",
      author: "Developer",
      slug: "database-management-prisma"
    }
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Blog</h1>
        <p className="text-lg text-muted-foreground mb-12">
          Articles, tutorials, and insights about modern web development.
        </p>
        
        <div className="grid gap-8">
          {posts.map((post) => (
            <article key={post.id} className="bg-card p-6 rounded-lg border hover:shadow-md transition-shadow">
              <div className="mb-4">
                <time className="text-sm text-muted-foreground">
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </time>
                <span className="text-sm text-muted-foreground mx-2">•</span>
                <span className="text-sm text-muted-foreground">{post.author}</span>
              </div>
              
              <h2 className="text-2xl font-semibold mb-3">
                <a href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                  {post.title}
                </a>
              </h2>
              
              <p className="text-muted-foreground mb-4">
                {post.excerpt}
              </p>
              
              <a 
                href={`/blog/${post.slug}`}
                className="text-primary hover:underline font-medium"
              >
                Read more →
              </a>
            </article>
          ))}
        </div>
        
        {posts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No blog posts yet. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  )
}