import { Button } from "@/components/ui/button";

export default function Navigation() {
  return (
    <nav className="px-6 py-4 border-b border-white/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <div className="text-xl font-bold text-slogan-accent">SloganAI</div>
          <div className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-slogan-muted hover:text-slogan-fg transition-colors">Product</a>
            <a href="#" className="text-slogan-muted hover:text-slogan-fg transition-colors">Pricing</a>
            <a href="#" className="text-slogan-muted hover:text-slogan-fg transition-colors">Resources</a>
            <a href="#" className="text-slogan-muted hover:text-slogan-fg transition-colors">Support</a>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <Button 
            variant="ghost" 
            className="text-slogan-muted hover:text-slogan-fg hover:bg-white/10"
            data-testid="button-signin"
          >
            Sign in
          </Button>
          <Button 
            className="bg-slogan-accent hover:bg-slogan-accent/90 text-slogan-accent-fg font-medium"
            data-testid="button-signup"
          >
            Sign up
          </Button>
        </div>
      </div>
    </nav>
  );
}
