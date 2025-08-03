import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Globe, Users, Target } from "lucide-react";

interface AboutSectionProps {
  onNavigate: (section: string) => void;
}

const AboutSection = ({ onNavigate }: AboutSectionProps) => {
  return (
    <section className="py-20 bg-gradient-card">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            About HopeConnect
          </h2>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            We believe every person has the power to create positive change. 
            Founded in 2015, HopeConnect connects passionate volunteers with 
            meaningful opportunities to make a lasting impact.
          </p>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="shadow-card hover:shadow-elegant transition-shadow duration-300">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-foreground/80">
                To connect compassionate individuals with impactful volunteer opportunities 
                that address critical social, environmental, and community needs worldwide.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card hover:shadow-elegant transition-shadow duration-300">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Our Vision</h3>
              <p className="text-foreground/80">
                A world where every community thrives through the collective power 
                of volunteers working together to solve challenges and build hope.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card hover:shadow-elegant transition-shadow duration-300">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Our Values</h3>
              <p className="text-foreground/80">
                Compassion, integrity, collaboration, and respect guide everything we do. 
                We believe in the dignity of every person and the power of unity.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Impact Areas */}
        <div className="bg-background rounded-2xl p-8 md:p-12 shadow-card">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-primary mb-4">Our Impact Areas</h3>
            <p className="text-lg text-foreground/80">
              We focus on creating sustainable change across these critical areas
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 rounded-lg hover:bg-muted/50 transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-semibold text-primary mb-2">Education</h4>
              <p className="text-sm text-foreground/70">Supporting quality education for all</p>
            </div>

            <div className="text-center p-6 rounded-lg hover:bg-muted/50 transition-colors">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Heart className="h-6 w-6 text-secondary" />
              </div>
              <h4 className="font-semibold text-primary mb-2">Healthcare</h4>
              <p className="text-sm text-foreground/70">Improving access to healthcare services</p>
            </div>

            <div className="text-center p-6 rounded-lg hover:bg-muted/50 transition-colors">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Globe className="h-6 w-6 text-accent" />
              </div>
              <h4 className="font-semibold text-primary mb-2">Environment</h4>
              <p className="text-sm text-foreground/70">Protecting our planet for future generations</p>
            </div>

            <div className="text-center p-6 rounded-lg hover:bg-muted/50 transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-semibold text-primary mb-2">Community</h4>
              <p className="text-sm text-foreground/70">Building stronger, more connected communities</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => onNavigate('volunteer')}
            >
              Join Our Mission
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;