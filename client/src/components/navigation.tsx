import { Button } from "@/components/ui/button";

export default function Navigation() {
  return (
    <nav className="px-6 py-4 border-b border-slogan-border">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-2">
            <div className="flex flex-col">
              <div className="text-xl font-black text-slogan-fg leading-none">LETS</div>
              <div className="text-xl font-black text-slogan-fg leading-none">METRIX</div>
            </div>
            <div className="flex space-x-1 items-end">
              <div className="w-2 h-4 bg-slogan-accent rounded-sm"></div>
              <div className="w-2 h-6 bg-slogan-accent rounded-sm"></div>
              <div className="w-2 h-8 bg-slogan-accent rounded-sm"></div>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-slogan-muted hover:text-slogan-fg transition-colors">For Merchants</a>
            <a href="#" className="text-slogan-muted hover:text-slogan-fg transition-colors">For Developers</a>
            <a href="#" className="text-slogan-muted hover:text-slogan-fg transition-colors">Company</a>
            <a href="#" className="text-slogan-muted hover:text-slogan-fg transition-colors">Resources</a>
            <a href="#" className="text-slogan-muted hover:text-slogan-fg transition-colors">App Insights</a>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <Button 
            variant="ghost" 
            className="text-slogan-muted hover:text-slogan-fg hover:bg-slogan-secondary"
            data-testid="button-signin"
          >
            Sign in
          </Button>
          <Button 
            className="bg-slogan-accent hover:bg-slogan-accent-90 text-slogan-accent-fg font-medium"
            data-testid="button-signup"
          >
            Sign up
          </Button>
        </div>
      </div>
    </nav>
  );
}
