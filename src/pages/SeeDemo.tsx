import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowLeft, Play, ArrowRight } from 'lucide-react';

const SeeDemo = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const demoSlides = [
    {
      title: "Organize your data in seconds",
      description: "Drag, drop, and watch your information fall into perfect place automatically.",
      image: "/placeholder.svg"
    },
    {
      title: "Invite your team instantly", 
      description: "Share workspaces with a single click and collaborate in real-time.",
      image: "/placeholder.svg"
    },
    {
      title: "Build beautiful interfaces",
      description: "Create stunning visual layouts without any design experience required.",
      image: "/placeholder.svg"
    },
    {
      title: "Deploy with confidence",
      description: "One-click deployment to production with automatic scaling and monitoring.",
      image: "/placeholder.svg"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % demoSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + demoSlides.length) % demoSlides.length);
  };

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 w-full h-full overflow-hidden -z-10">
        <iframe 
          src='https://my.spline.design/animatedbackgroundgradientforweb-QQJp2dBfngHGTzFBGlCKPEmD/' 
          frameBorder='0' 
          width='100%' 
          height='100%'
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ border: 'none' }}
        />
      </div>
      
      {/* Back Button */}
      <Link 
        to="/" 
        className="fixed top-6 left-6 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all text-white/80 hover:text-white z-20"
      >
        <ArrowLeft className="h-5 w-5" />
      </Link>

      {/* Page Content */}
      <div className="relative z-10 pt-20">
        {/* Header Section */}
        <div className="text-center mb-16 px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">See Lovable in Action</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Explore the product demo on your own terms — anytime, anywhere.
          </p>
        </div>

        {/* Video Demo Section - Centered */}
        <div className="max-w-4xl mx-auto px-4 mb-20">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-white text-center">Product Demo</h2>
            
            <div className="relative">
              <div className="aspect-video bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/20 overflow-hidden">
                <Button 
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-white rounded-full p-6"
                >
                  <Play className="h-8 w-8 ml-1" />
                </Button>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-lg pointer-events-none" />
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="font-semibold">Product Overview</h4>
                <p className="text-sm text-white/80">3:42 duration</p>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Section */}
        <div className="max-w-4xl mx-auto px-4 mb-20">
          <div className="space-y-8">
            <h2 className="text-2xl font-semibold text-white text-center">Key Features Walkthrough</h2>
            
            <div className="relative">
              <div className="aspect-video bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/20 overflow-hidden">
                <img 
                  src={demoSlides[currentSlide].image} 
                  alt={demoSlides[currentSlide].title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Navigation Arrows */}
              <Button
                variant="ghost"
                size="icon"
                onClick={prevSlide}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white rounded-full"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={nextSlide}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white rounded-full"
              >
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Slide Content */}
            <div className="text-center space-y-2">
              <h3 className="text-xl font-semibold text-white">{demoSlides[currentSlide].title}</h3>
              <p className="text-white/80">{demoSlides[currentSlide].description}</p>
            </div>

            {/* Slide Indicators */}
            <div className="flex justify-center space-x-2">
              {demoSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentSlide ? 'bg-primary' : 'bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="max-w-2xl mx-auto px-4 text-center pb-20">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
            <p className="text-white/80 mb-6 text-lg">That's just the start. Want the VIP tour?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white font-semibold"
              >
                Show Me the Magic
              </Button>
              <Button 
                variant="outline"
                size="lg"
                asChild
                className="border-white/20 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white"
              >
                <Link to="/request-demo">Get a Personalized Demo</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeeDemo;