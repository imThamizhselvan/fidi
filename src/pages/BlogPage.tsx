import { motion } from 'framer-motion'
import { Clock, User, Tag } from 'lucide-react'
import { blogPosts } from '@/constants/blog'
import { GlassCard } from '@/components/ui/GlassCard'
import { GradientOrb } from '@/components/backgrounds/GradientOrb'


export function BlogPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero */}
      <section className="relative px-6 py-20 overflow-hidden">
        <GradientOrb color="cyan" position="top-[-10%] left-[-5%]" size="w-[400px] h-[400px]" />
        <GradientOrb color="purple" position="bottom-[-20%] right-[-10%]" size="w-[500px] h-[500px]" />

        <motion.div
          className="relative max-w-4xl mx-auto text-center z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-text text-glow">Blog</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Insights, tutorials, and stories from the Fidisys engineering team.
          </p>
        </motion.div>
      </section>

      {/* Blog Posts */}
      <section className="px-6 pb-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, i) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <GlassCard className="h-full flex flex-col group cursor-pointer">
                <div className="h-40 rounded-xl mb-5 overflow-hidden bg-dark-800">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium text-accent-blue bg-accent-blue/10 rounded-full px-3 py-1 flex items-center gap-1">
                    <Tag size={12} />
                    {post.category}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-accent-blue transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-400 mb-4 flex-1">{post.description}</p>

                <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-white/5">
                  <span className="flex items-center gap-1">
                    <User size={12} />
                    {post.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {post.readTime}
                  </span>
                </div>

                <p className="text-xs text-gray-600 mt-2">{post.date}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
