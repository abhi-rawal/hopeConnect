import { Heart, Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Mission */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-secondary rounded-full"></div>
              <h3 className="text-xl font-bold">HopeConnect</h3>
            </div>
            <p className="text-primary-foreground/80 mb-4 max-w-md">
              Connecting passionate volunteers with meaningful opportunities to create 
              positive change in communities worldwide.
            </p>
            <div className="flex items-center space-x-2 text-sm text-primary-foreground/80">
              <Heart className="h-4 w-4 text-secondary" />
              <span>Building hope, one volunteer at a time</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><a href="#" className="hover:text-secondary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Volunteer</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Projects</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Impact Stories</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Resources</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Get in Touch</h4>
            <div className="space-y-3 text-sm text-primary-foreground/80">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-secondary" />
                <span>hello@hopeconnect.org</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-secondary" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-secondary" />
                <span>123 Hope Street, Unity City</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-sm text-primary-foreground/80">
            © 2024 HopeConnect. All rights reserved. Built with ❤️ for making a difference.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;