import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated background */}
      <div className="absolute inset-0 grid-pattern opacity-50"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background"></div>
      
      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-glow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }}></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8 animate-slide-in">
            <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
              Enterprise-Grade AI System
            </Badge>
            
            <div>
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6">
                <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                  LIDRA-X
                </span>
              </h2>
              <p className="text-2xl sm:text-3xl text-muted-foreground font-display mb-4">
                Latent Identity Decomposition & Reconstruction Platform
              </p>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
                Enterprise-scale AI platform for detecting morphed facial images, 
                decomposing identity contributors, reconstructing probable original faces, 
                and providing explainable, auditable forensic analysis.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow group">
                <span>Start Analysis</span>
                <svg 
                  className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
              <Button size="lg" variant="outline" className="border-primary/30 hover:bg-primary/10">
                View Documentation
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div>
                <div className="text-3xl font-display font-bold text-primary">99.8%</div>
                <div className="text-sm text-muted-foreground">Accuracy</div>
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-accent">2.5s</div>
                <div className="text-sm text-muted-foreground">Avg Analysis</div>
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-secondary">100%</div>
                <div className="text-sm text-muted-foreground">Auditable</div>
              </div>
            </div>
          </div>

          {/* Right content - Hero Image */}
          <div className="relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="relative rounded-2xl overflow-hidden shadow-elegant border border-border/50">
              <img
                src="https://images.unsplash.com/photo-1697577418970-95d99b5a55cf"
                alt="AI Technology"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
            </div>
            
            {/* Floating cards */}
            <div className="absolute -top-6 -right-6 bg-card/90 backdrop-blur-sm border border-border rounded-xl p-4 shadow-glow animate-pulse-glow">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">AI Active</span>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-card/90 backdrop-blur-sm border border-border rounded-xl p-4 shadow-elegant">
              <div className="text-xs text-muted-foreground mb-1">Processing Speed</div>
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-display font-bold text-accent">3.2M</span>
                <span className="text-sm text-muted-foreground">ops/sec</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
