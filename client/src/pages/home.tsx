import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Users, Brain, Zap, Trophy, Target, Star, CheckCircle } from "lucide-react";
import { SiApple, SiGoogleplay } from "react-icons/si";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import heroBackground from "@assets/generated_images/Dark_energetic_fitness_hero_background_e346fde4.png";
import appMockup from "@assets/generated_images/FitLovers_app_interface_mockup_d4d835dd.png";
import friendsCelebrating from "@assets/generated_images/Friends_celebrating_fitness_achievements_051dfe79.png";

export default function Home() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/50 border-b border-border transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <button 
            onClick={() => scrollToSection("hero")} 
            className="flex items-center gap-2 hover-elevate rounded-lg px-2 py-1 transition-all"
            data-testid="button-logo"
          >
            <Zap className="w-8 h-8 text-primary" />
            <span className="text-2xl font-display font-bold text-foreground">FitLovers</span>
          </button>
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => scrollToSection("features")}
              data-testid="button-features"
            >
              Features
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => scrollToSection("testimonials")}
              data-testid="button-about"
            >
              Testimonials
            </Button>
            <Button 
              size="sm" 
              onClick={() => scrollToSection("cta")}
              data-testid="button-download"
            >
              Download
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBackground})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/70 to-background" />
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <Badge className="mb-6 text-base px-4 py-2" data-testid="badge-new-feature">
            <Star className="w-4 h-4 mr-2" />
            AI-Powered Personal Training
          </Badge>
          
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-display font-bold text-foreground mb-6 leading-tight">
            Transform Your<br />
            <span className="bg-gradient-to-r from-chart-1 via-chart-2 to-chart-3 bg-clip-text text-transparent">
              Fitness Journey
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            Join 500K+ users achieving their fitness goals with personalized AI coaching, 
            gamified challenges, and a community that pushes you further.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button 
              size="lg" 
              className="text-lg h-14 px-8 min-w-[200px]"
              data-testid="button-get-started"
            >
              Get Started Free
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg h-14 px-8 min-w-[200px] backdrop-blur-md bg-background/20"
              data-testid="button-watch-demo"
            >
              Watch Demo
            </Button>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button 
              variant="ghost" 
              className="backdrop-blur-md bg-background/30 hover:bg-background/40"
              data-testid="button-app-store"
            >
              <SiApple className="w-6 h-6 mr-2" />
              App Store
            </Button>
            <Button 
              variant="ghost" 
              className="backdrop-blur-md bg-background/30 hover:bg-background/40"
              data-testid="button-google-play"
            >
              <SiGoogleplay className="w-5 h-5 mr-2" />
              Google Play
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 md:py-16 border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center" data-testid="stat-users">
              <div className="text-4xl md:text-5xl font-display font-bold bg-gradient-to-r from-chart-1 to-chart-2 bg-clip-text text-transparent mb-2">
                500K+
              </div>
              <div className="text-muted-foreground">Active Users</div>
            </div>
            <div className="text-center" data-testid="stat-workouts">
              <div className="text-4xl md:text-5xl font-display font-bold bg-gradient-to-r from-chart-2 to-chart-3 bg-clip-text text-transparent mb-2">
                10M+
              </div>
              <div className="text-muted-foreground">Workouts Completed</div>
            </div>
            <div className="text-center" data-testid="stat-satisfaction">
              <div className="text-4xl md:text-5xl font-display font-bold bg-gradient-to-r from-chart-3 to-chart-1 bg-clip-text text-transparent mb-2">
                98%
              </div>
              <div className="text-muted-foreground">Satisfaction Rate</div>
            </div>
            <div className="text-center" data-testid="stat-countries">
              <div className="text-4xl md:text-5xl font-display font-bold bg-gradient-to-r from-chart-1 to-chart-3 bg-clip-text text-transparent mb-2">
                120+
              </div>
              <div className="text-muted-foreground">Countries</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              FitLovers combines cutting-edge AI technology with proven fitness science 
              to deliver results that last.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Personalized Workouts */}
            <Card 
              className="p-8 border-2 border-chart-1/50 hover-elevate transition-all duration-300 relative overflow-hidden group hover:border-chart-1 hover:shadow-lg hover:shadow-chart-1/20"
              data-testid="card-feature-personalized"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-chart-1/20 to-transparent rounded-full blur-2xl" />
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-chart-1 to-chart-2 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Target className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-4">
                  Personalized Workouts
                </h3>
                <p className="text-base text-muted-foreground mb-6">
                  AI-powered workout plans tailored to your fitness level, goals, and preferences. 
                  Adapt in real-time based on your progress and feedback.
                </p>
                <div className="flex items-center gap-2 text-sm text-chart-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Adapts to your progress</span>
                </div>
              </div>
            </Card>

            {/* Gamification */}
            <Card 
              className="p-8 border-2 border-chart-2/50 hover-elevate transition-all duration-300 relative overflow-hidden group hover:border-chart-2 hover:shadow-lg hover:shadow-chart-2/20"
              data-testid="card-feature-gamification"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-chart-2/20 to-transparent rounded-full blur-2xl" />
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-chart-2 to-chart-3 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Trophy className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-4">
                  Compete With Friends
                </h3>
                <p className="text-base text-muted-foreground mb-6">
                  Turn fitness into a game. Challenge friends, earn badges, climb leaderboards, 
                  and stay motivated with friendly competition.
                </p>
                <div className="flex items-center gap-2 text-sm text-chart-3">
                  <CheckCircle className="w-4 h-4" />
                  <span>Weekly challenges & rewards</span>
                </div>
              </div>
            </Card>

            {/* AI Coaching */}
            <Card 
              className="p-8 border-2 border-chart-3/50 hover-elevate transition-all duration-300 relative overflow-hidden group hover:border-chart-3 hover:shadow-lg hover:shadow-chart-3/20"
              data-testid="card-feature-ai-coaching"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-chart-3/20 to-transparent rounded-full blur-2xl" />
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-chart-3 to-chart-1 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Brain className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-4">
                  AI Coaching
                </h3>
                <p className="text-base text-muted-foreground mb-6">
                  Get instant feedback, form corrections, and motivational support from your 
                  AI coach. Available 24/7 to answer questions and keep you on track.
                </p>
                <div className="flex items-center gap-2 text-sm text-chart-1">
                  <CheckCircle className="w-4 h-4" />
                  <span>Real-time form analysis</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section - Alternating Layout */}
      <section className="py-20 md:py-32 bg-card/30">
        <div className="max-w-7xl mx-auto px-6">
          {/* Benefit 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
            <div className="order-2 lg:order-1">
              <Badge className="mb-4" data-testid="badge-benefit-1">
                Smart Training
              </Badge>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                Workouts That Evolve With You
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Our AI analyzes your performance, recovery patterns, and preferences to create 
                the perfect workout plan. As you get stronger, your workouts automatically adjust 
                to keep you challenged and progressing.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-chart-2 flex-shrink-0 mt-1" />
                  <span className="text-foreground">Dynamic difficulty adjustment based on performance</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-chart-2 flex-shrink-0 mt-1" />
                  <span className="text-foreground">Recovery-aware scheduling to prevent burnout</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-chart-2 flex-shrink-0 mt-1" />
                  <span className="text-foreground">Personalized exercise substitutions for injuries</span>
                </li>
              </ul>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-chart-1/30 to-chart-2/30 rounded-2xl blur-3xl" />
                <img 
                  src={appMockup} 
                  alt="FitLovers app showing personalized workout plan" 
                  className="relative rounded-2xl shadow-2xl"
                  data-testid="img-app-mockup-1"
                />
              </div>
            </div>
          </div>

          {/* Benefit 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-chart-2/30 to-chart-3/30 rounded-2xl blur-3xl" />
                <img 
                  src={appMockup} 
                  alt="FitLovers app showing AI coaching interface" 
                  className="relative rounded-2xl shadow-2xl"
                  data-testid="img-app-mockup-2"
                />
              </div>
            </div>
            <div>
              <Badge className="mb-4" data-testid="badge-benefit-2">
                AI-Powered Guidance
              </Badge>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                Your Personal Coach, Always Available
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Get expert guidance without the expert price tag. Our AI coach provides real-time 
                form feedback, answers your questions instantly, and keeps you motivated every step 
                of the way.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-chart-3 flex-shrink-0 mt-1" />
                  <span className="text-foreground">Video analysis for perfect form</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-chart-3 flex-shrink-0 mt-1" />
                  <span className="text-foreground">Instant answers to fitness questions</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-chart-3 flex-shrink-0 mt-1" />
                  <span className="text-foreground">Motivational support when you need it most</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Gamification Showcase */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
              Fitness Is More Fun Together
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Challenge friends, join community events, and celebrate victories together. 
              Because motivation multiplies when shared.
            </p>
          </div>

          <div className="relative mb-12">
            <div className="absolute inset-0 bg-gradient-to-r from-chart-2/20 via-chart-3/20 to-chart-1/20 rounded-2xl blur-3xl" />
            <img 
              src={friendsCelebrating} 
              alt="Friends celebrating fitness achievements together" 
              className="relative rounded-2xl w-full h-[400px] object-cover"
              data-testid="img-friends-celebrating"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 hover-elevate" data-testid="card-leaderboards">
              <Users className="w-12 h-12 text-chart-2 mb-4" />
              <h4 className="text-xl font-display font-semibold text-foreground mb-2">
                Leaderboards
              </h4>
              <p className="text-muted-foreground">
                Compete with friends and the global community. Track your rank and push for the top.
              </p>
            </Card>

            <Card className="p-6 hover-elevate" data-testid="card-challenges">
              <Trophy className="w-12 h-12 text-chart-3 mb-4" />
              <h4 className="text-xl font-display font-semibold text-foreground mb-2">
                Weekly Challenges
              </h4>
              <p className="text-muted-foreground">
                New challenges every week. Complete them to earn exclusive badges and rewards.
              </p>
            </Card>

            <Card className="p-6 hover-elevate" data-testid="card-achievements">
              <Star className="w-12 h-12 text-chart-1 mb-4" />
              <h4 className="text-xl font-display font-semibold text-foreground mb-2">
                Achievements
              </h4>
              <p className="text-muted-foreground">
                Unlock achievements as you hit milestones. Showcase your dedication and progress.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Proof / Testimonials */}
      <section id="testimonials" className="py-20 md:py-32 bg-card/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
              Loved by Fitness Enthusiasts Worldwide
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Join thousands who have transformed their lives with FitLovers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="p-8" data-testid="card-testimonial-1">
              <div className="flex items-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-chart-1 text-chart-1" />
                ))}
              </div>
              <p className="text-lg text-foreground mb-6">
                "FitLovers completely changed how I approach fitness. The AI coaching is like having 
                a personal trainer in my pocket, and competing with friends keeps me accountable."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-chart-1 to-chart-2 flex items-center justify-center text-lg font-semibold">
                  SK
                </div>
                <div>
                  <div className="font-semibold text-foreground">Sarah K.</div>
                  <div className="text-sm text-muted-foreground">Lost 30 lbs in 4 months</div>
                </div>
              </div>
            </Card>

            <Card className="p-8" data-testid="card-testimonial-2">
              <div className="flex items-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-chart-2 text-chart-2" />
                ))}
              </div>
              <p className="text-lg text-foreground mb-6">
                "The gamification features are genius. I've never been this consistent with working out. 
                The weekly challenges with my friends make every workout exciting."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-chart-2 to-chart-3 flex items-center justify-center text-lg font-semibold">
                  MJ
                </div>
                <div>
                  <div className="font-semibold text-foreground">Mike J.</div>
                  <div className="text-sm text-muted-foreground">300+ day streak</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="cta" className="py-20 md:py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-chart-1/20 via-chart-2/20 to-chart-3/20 rounded-3xl blur-3xl" />
            <div className="relative bg-card border-2 border-card-border rounded-3xl p-12 md:p-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
                Start Your Transformation Today
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Join 500K+ users and experience fitness like never before. 
                Download FitLovers now and get your first week free.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <Button 
                  size="lg" 
                  className="text-lg h-14 px-8 min-w-[200px]"
                  data-testid="button-cta-download"
                >
                  Download Now
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="text-lg h-14 px-8 min-w-[200px]"
                  data-testid="button-cta-learn-more"
                >
                  Learn More
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button 
                  variant="ghost"
                  data-testid="button-cta-app-store"
                >
                  <SiApple className="w-6 h-6 mr-2" />
                  App Store
                </Button>
                <Button 
                  variant="ghost"
                  data-testid="button-cta-google-play"
                >
                  <SiGoogleplay className="w-5 h-5 mr-2" />
                  Google Play
                </Button>
              </div>

              <div className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-chart-2" />
                  Free 7-day trial
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-chart-2" />
                  No credit card required
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-chart-2" />
                  Cancel anytime
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 md:py-16 bg-card/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-8 h-8 text-primary" />
                <span className="text-2xl font-display font-bold text-foreground">FitLovers</span>
              </div>
              <p className="text-muted-foreground mb-4">
                Transform your fitness journey with AI-powered coaching and community support.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-about">About Us</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-careers">Careers</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-press">Press</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-contact">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Features</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-workouts">Workouts</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-coaching">AI Coaching</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-challenges">Challenges</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-community">Community</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-privacy">Privacy Policy</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-terms">Terms of Service</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-cookies">Cookie Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2025 FitLovers. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-twitter">
                Twitter
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-instagram">
                Instagram
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-facebook">
                Facebook
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
