import { useParams, Link as RouterLink } from 'react-router-dom';
import { Header } from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, Clock, Share2, Twitter, Linkedin, Link } from 'lucide-react';

const BlogPost = () => {
  const { slug } = useParams();

  // In a real app, you'd fetch the post based on the slug
  // For demo purposes, we'll show a sample post
  const post = {
    title: 'How AI is Reducing Billing Errors by 95% in Small Clinics',
    excerpt: 'Learn how Wumi Health\'s AI-powered claims scrubber has helped hundreds of practices eliminate costly billing mistakes and recover lost revenue.',
    category: 'Technology',
    readTime: '5 min read',
    date: 'March 15, 2024',
    author: 'Dr. Alex Chen',
    content: `
    <p>Small healthcare practices lose an average of 3-5% of their potential revenue to preventable billing errors. For a practice generating $1 million annually, that's $30,000-$50,000 left on the table every year.</p>

    <p>After implementing Wumi Health's AI-powered claims scrubber across hundreds of practices, we've seen remarkable results: a 95% reduction in billing errors and an average revenue recovery of $42,000 per practice in the first year.</p>

    <h2>The Hidden Cost of Billing Errors</h2>

    <p>Before diving into solutions, let's understand the scope of the problem. Common billing errors include:</p>

    <ul>
      <li><strong>Incorrect coding:</strong> Using outdated or inappropriate CPT codes</li>
      <li><strong>Missing documentation:</strong> Incomplete patient records that don't support the billed services</li>
      <li><strong>Duplicate claims:</strong> Accidentally billing the same service multiple times</li>
      <li><strong>Timing errors:</strong> Claims submitted outside the allowed timeframe</li>
    </ul>

    <p>These errors don't just cost money—they consume valuable staff time in resubmissions and appeals, create compliance risks, and damage relationships with insurance providers.</p>

    <h2>How AI Changes the Game</h2>

    <p>Wumi Health's AI claims scrubber works by analyzing every claim before submission, comparing it against:</p>

    <ul>
      <li>Current CPT and ICD-10 coding standards</li>
      <li>Insurance-specific requirements and preferences</li>
      <li>Historical data from similar claims</li>
      <li>Documentation completeness requirements</li>
    </ul>

    <p>The system flags potential issues and suggests corrections in real-time, allowing staff to fix problems before claims are submitted rather than dealing with denials later.</p>

    <h2>Real-World Results</h2>

    <p>Dr. Sarah Martinez, who runs a family medicine practice in Phoenix, saw immediate improvements after implementing the system:</p>

    <blockquote>
      "In our first month with Wumi Health, our clean claims rate jumped from 78% to 96%. We're now collecting an additional $8,000 per month that we were previously losing to billing errors. The time savings alone has been incredible—my billing specialist can now focus on patient care instead of chasing denials."
    </blockquote>

    <h2>The Bottom Line</h2>

    <p>AI-powered billing isn't just about preventing errors—it's about transforming your practice's financial health. When you eliminate the time and cost associated with billing mistakes, you free up resources to focus on what matters most: patient care.</p>

    <p>Ready to see how AI can transform your billing process? <a href="/contact">Schedule a demo</a> and discover how much revenue your practice could be recovering.</p>
    `
  };

  const relatedPosts = [
    {
      slug: 'practice-management-2024',
      title: 'The Future of Practice Management: 2024 Trends',
      category: 'Industry Insights'
    },
    {
      slug: 'physician-burnout-admin-burden',
      title: 'Breaking: Administrative Burden is the #1 Cause of Physician Burnout',
      category: 'Research'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Back Navigation */}
      <section className="pt-20 pb-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button variant="ghost" asChild className="mb-6">
            <a href="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </a>
          </Button>
        </div>
      </section>

      {/* Article Header */}
      <section className="pb-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <span className="bg-wumi-primary/10 text-wumi-primary px-3 py-1 rounded-full text-sm font-medium">
              {post.category}
            </span>
          </div>
          
          <h1 className="text-h1 font-bold text-neutral-900 mb-6 leading-tight">
            {post.title}
          </h1>
          
          <p className="text-lead text-neutral-700 mb-8">
            {post.excerpt}
          </p>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-8 border-b border-neutral-300">
            <div className="flex items-center space-x-6 text-sm text-neutral-500">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-hero rounded-full"></div>
                <span className="font-medium text-neutral-900">{post.author}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{post.readTime}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm text-neutral-500 mr-2">Share:</span>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Link className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            className="prose prose-lg max-w-none prose-headings:text-neutral-900 prose-p:text-neutral-700 prose-a:text-wumi-primary prose-strong:text-neutral-900 prose-ul:text-neutral-700 prose-blockquote:border-wumi-primary prose-blockquote:text-neutral-700"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </article>

      {/* Author Bio */}
      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-neutral-100 rounded-2xl p-8">
            <div className="flex items-start space-x-4">
              <div className="w-16 h-16 bg-gradient-hero rounded-full flex-shrink-0"></div>
              <div>
                <h3 className="font-semibold text-neutral-900 mb-2">{post.author}</h3>
                <p className="text-neutral-700 mb-4">
                  Founder & CEO of Wumi Health. Practicing physician turned healthcare entrepreneur 
                  passionate about solving administrative inefficiencies in small practices.
                </p>
                <div className="flex space-x-2">
                  <Button variant="ghost" size="sm">
                    <Twitter className="mr-2 h-4 w-4" />
                    Follow
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Linkedin className="mr-2 h-4 w-4" />
                    Connect
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-h2 font-bold text-neutral-900 mb-8">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedPosts.map((relatedPost) => (
              <article key={relatedPost.slug} className="bg-white rounded-2xl shadow-wumi p-6 hover:shadow-xl transition-shadow">
                <div className="h-32 bg-gradient-hero rounded-lg mb-4"></div>
                <span className="bg-neutral-100 text-neutral-700 px-2 py-1 rounded text-xs font-medium mb-3 inline-block">
                  {relatedPost.category}
                </span>
                <h3 className="font-semibold text-neutral-900 mb-4">
                  {relatedPost.title}
                </h3>
                <Button variant="ghost" size="sm" asChild>
                  <a href={`/blog/${relatedPost.slug}`}>
                    Read More <ArrowLeft className="ml-2 h-4 w-4 rotate-180" />
                  </a>
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-hero text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-h2 font-bold mb-4">
            Ready to transform your practice?
          </h2>
          <p className="text-lead text-white/90 mb-8">
            Join hundreds of clinics using Wumi Health to eliminate billing errors and focus on patient care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero-outline" size="lg" asChild>
              <RouterLink to="/join-waitlist">Join the Waitlist</RouterLink>
            </Button>
            <Button variant="ghost" size="lg" className="text-white border-white hover:bg-white hover:text-neutral-900" asChild>
              <RouterLink to="/request-demo">Schedule Demo</RouterLink>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPost;