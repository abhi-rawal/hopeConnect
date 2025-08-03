import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-volunteers.jpg";

interface HeroSectionProps {
  onNavigate: (section: string) => void;
}

const HeroSection = ({ onNavigate }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-transparent"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Building <span className="text-secondary">Hope</span> Together
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
            Join thousands of volunteers making a real difference in communities worldwide. 
            Your time, skills, and passion can change lives.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => onNavigate('volunteer')}
              className="text-lg px-8 py-6"
            >
              Start Volunteering
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => onNavigate('about')}
              className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
      
      {/* Stats Section */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl md:text-3xl font-bold text-primary">12,500+</div>
              <div className="text-sm text-foreground/70">Volunteers</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-secondary">45</div>
              <div className="text-sm text-foreground/70">Countries</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-accent">2.3M</div>
              <div className="text-sm text-foreground/70">Lives Impacted</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-primary">850+</div>
              <div className="text-sm text-foreground/70">Projects</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;