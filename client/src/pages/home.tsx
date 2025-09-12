import { useState } from "react";
import Navigation from "@/components/navigation";
import SloganGeneratorForm from "@/components/slogan-generator-form";
import SloganResults from "@/components/slogan-results";
import type { SloganResponse } from "@shared/schema";

export default function Home() {
  const [results, setResults] = useState<SloganResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleResults = (newResults: SloganResponse) => {
    setResults(newResults);
  };

  const handleLoading = (loading: boolean) => {
    setIsLoading(loading);
  };

  return (
    <div className="gradient-bg min-h-screen text-slogan-fg font-sans">
      <Navigation />
      
      {/* Hero Section */}
      <div className="px-6 py-12 md:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-sm text-slogan-muted mb-4" data-testid="text-breadcrumb">
              Marketing Tools /
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight" data-testid="text-main-title">
              Create the Perfect <span className="text-slogan-accent">Marketing Slogan</span><br />
              for Your Brand
            </h1>
            <p className="text-lg md:text-xl text-slogan-muted max-w-2xl mx-auto" data-testid="text-subtitle">
              Generate compelling marketing slogans with AI. Our smart analytics and expert suggestions help you craft memorable taglines that boost your business efficiency and sales.
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Generator Form */}
            <SloganGeneratorForm 
              onResults={handleResults}
              onLoading={handleLoading}
            />

            {/* Results Section */}
            <SloganResults 
              results={results}
              isLoading={isLoading}
            />
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="px-6 py-16 border-t border-slogan-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-slogan-fg" data-testid="text-features-title">
              Why Choose LetsMetrix Slogan Generator?
            </h2>
            <p className="text-lg text-slogan-muted" data-testid="text-features-subtitle">
              Powered by advanced AI technology and smart analytics to create compelling marketing messages
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-12 h-12 bg-slogan-accent-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-slogan-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2 text-slogan-fg">Instant Generation</h3>
              <p className="text-slogan-muted">
                Get multiple creative slogans in seconds with our AI-powered technology
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-12 h-12 bg-slogan-accent-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-slogan-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2 text-slogan-fg">Multiple Languages</h3>
              <p className="text-slogan-muted">
                Create slogans in various languages to reach global audiences
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-12 h-12 bg-slogan-accent-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-slogan-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2 text-slogan-fg">AI Explanations</h3>
              <p className="text-slogan-muted">
                Understand the meaning and strategy behind each generated slogan
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-slogan-border">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-slogan-muted" data-testid="text-footer">
            © 2024 LetsMetrix. Built with advanced AI technology and smart analytics to help your brand stand out.
          </p>
        </div>
      </footer>
    </div>
  );
}
