import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight, Calendar, Clock, Search } from 'lucide-react';
import { useState } from 'react';

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const blogPosts = [
    {
      slug: 'reducing-billing-errors-ai',
      title: 'How AI is Reducing Billing Errors by 95% in Small Clinics',
      excerpt: 'Learn how Wumi Health\'s AI-powered claims scrubber has helped hundreds of practices eliminate costly billing mistakes and recover lost revenue.',
      category: 'Technology',
      readTime: '5 min read',
      date: 'March 15, 2024',
      featured: true
    },
    {
      slug: 'practice-management-2024',
      title: 'The Future of Practice Management: 2024 Trends',
      excerpt: 'Discover the key trends shaping healthcare technology and how small practices can stay competitive in an evolving landscape.',
      category: 'Industry Insights',
      readTime: '7 min read',
      date: 'March 10, 2024',
      featured: false
    },
    {
      slug: 'physician-burnout-admin-burden',
      title: 'Breaking: Administrative Burden is the #1 Cause of Physician Burnout',
      excerpt: 'New research reveals how excessive paperwork is driving doctors away from medicine—and what we can do about it.',
      category: 'Research',
      readTime: '6 min read',
      date: 'March 5, 2024',
      featured: false
    },
    {
      slug: 'hipaa-compliance-small-practices',
      title: 'HIPAA Compliance Made Simple for Small Practices',
      excerpt: 'A comprehensive guide to staying HIPAA compliant without breaking the bank or overwhelming your staff.',
      category: 'Compliance',
      readTime: '8 min read',
      date: 'February 28, 2024',
      featured: false
    },
    {
      slug: 'roi-practice-management-software',
      title: 'Calculating ROI: When Practice Management Software Pays for Itself',
      excerpt: 'Real-world case studies showing how practices recoup their software investment within 3-6 months.',
      category: 'Business',
      readTime: '4 min read',
      date: 'February 20, 2024',
      featured: false
    },
    {
      slug: 'ai-scribe-documentation-accuracy',
      title: 'AI Scribes vs. Human Documentation: Accuracy Comparison Study',
      excerpt: 'Independent analysis comparing AI-generated clinical notes with traditional documentation methods.',
      category: 'Research',
      readTime: '9 min read',
      date: 'February 15, 2024',
      featured: false
    }
  ];

  const categories = ['All', 'Technology', 'Industry Insights', 'Research', 'Compliance', 'Business'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-h1 font-bold text-neutral-900 mb-6">
            Insights for Modern<br />
            <span className="text-wumi-primary">Healthcare Practices</span>
          </h1>
          <p className="text-lead text-neutral-700 max-w-2xl mx-auto mb-8">
            Stay informed with the latest trends, research, and best practices 
            in practice management and healthcare technology.
          </p>
          
          {/* Search */}
          <div className="max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-500" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "primary" : "ghost"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && selectedCategory === 'All' && (
        <section className="pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-feature rounded-2xl shadow-wumi overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
                <div>
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="bg-wumi-accent text-neutral-900 px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </span>
                    <span className="text-neutral-500 text-sm">{featuredPost.category}</span>
                  </div>
                  <h2 className="text-h2 font-bold text-neutral-900 mb-4">
                    {featuredPost.title}
                  </h2>
                  <p className="text-neutral-700 mb-6">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center space-x-4 mb-6 text-sm text-neutral-500">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{featuredPost.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                  <Button variant="primary" asChild>
                    <a href={`/blog/${featuredPost.slug}`}>
                      Read Article <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
                <div className="bg-white rounded-xl p-6">
                  <div className="w-full h-48 bg-gradient-hero rounded-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <article key={post.slug} className="bg-white rounded-2xl shadow-wumi overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-48 bg-gradient-hero"></div>
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="bg-neutral-100 text-neutral-700 px-2 py-1 rounded text-xs font-medium">
                      {post.category}
                    </span>
                    <div className="flex items-center space-x-1 text-xs text-neutral-500">
                      <Clock className="h-3 w-3" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-neutral-700 mb-4 text-sm line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1 text-xs text-neutral-500">
                      <Calendar className="h-3 w-3" />
                      <span>{post.date}</span>
                    </div>
                    <Button variant="ghost" size="sm" asChild>
                      <a href={`/blog/${post.slug}`}>
                        Read More <ArrowRight className="ml-1 h-3 w-3" />
                      </a>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          
          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-neutral-500">No articles found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-neutral-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-h2 font-bold text-neutral-900 mb-4">
            Stay Updated
          </h2>
          <p className="text-lead text-neutral-700 mb-8">
            Get the latest insights delivered to your inbox every week.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="flex-1"
            />
            <Button variant="primary">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;