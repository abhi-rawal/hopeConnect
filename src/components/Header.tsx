import { Button } from "@/components/ui/button";

interface HeaderProps {
  onNavigate: (section: string) => void;
  currentSection: string;
}

const Header = ({ onNavigate, currentSection }: HeaderProps) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-hero rounded-full"></div>
            <h1 className="text-xl font-bold text-primary">HopeConnect</h1>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => onNavigate('home')}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                currentSection === 'home' ? 'text-primary' : 'text-foreground/80'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('about')}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                currentSection === 'about' ? 'text-primary' : 'text-foreground/80'
              }`}
            >
              About Us
            </button>
            <button
              onClick={() => onNavigate('volunteer')}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                currentSection === 'volunteer' ? 'text-primary' : 'text-foreground/80'
              }`}
            >
              Volunteer
            </button>
          </nav>
          
          <Button 
            variant="hero" 
            size="sm"
            onClick={() => onNavigate('volunteer')}
          >
            Get Involved
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;