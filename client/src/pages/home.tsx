import { useState, useEffect } from "react";
import Navigation from "@/components/navigation";
import SloganGeneratorForm from "@/components/slogan-generator-form";
import SloganResults from "@/components/slogan-results";
import type { SloganResponse } from "@shared/schema";

export default function Home() {
  const [results, setResults] = useState<SloganResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // SEO Meta Tags and JSON-LD Setup
  useEffect(() => {
    // Set page title
    document.title = "Marketing Slogan Generator – Free AI to Create Marketing Slogans | LetsMetrix";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]') as HTMLMetaElement;
    if (metaDescription) {
      metaDescription.content = "Generate winning marketing slogans in seconds. Use LetsMetrix's free AI Marketing Slogan Generator to craft memorable, on-brand taglines with explanations and tips.";
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = "Generate winning marketing slogans in seconds. Use LetsMetrix's free AI Marketing Slogan Generator to craft memorable, on-brand taglines with explanations and tips.";
      document.head.appendChild(meta);
    }

    // Add canonical link
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = window.location.href;

    // Add Open Graph tags
    const ogTags = [
      { property: 'og:title', content: 'Marketing Slogan Generator – Free AI to Create Marketing Slogans | LetsMetrix' },
      { property: 'og:description', content: "Generate winning marketing slogans in seconds. Use LetsMetrix's free AI Marketing Slogan Generator to craft memorable, on-brand taglines with explanations and tips." },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: window.location.href },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'Marketing Slogan Generator – Free AI to Create Marketing Slogans | LetsMetrix' },
      { name: 'twitter:description', content: "Generate winning marketing slogans in seconds. Use LetsMetrix's free AI Marketing Slogan Generator to craft memorable, on-brand taglines with explanations and tips." }
    ];

    ogTags.forEach(tag => {
      const property = tag.property || tag.name;
      const attribute = tag.property ? 'property' : 'name';
      if (!property) return;
      let existingTag = document.querySelector(`meta[${attribute}="${property}"]`) as HTMLMetaElement;
      if (!existingTag) {
        existingTag = document.createElement('meta');
        existingTag.setAttribute(attribute, property);
        document.head.appendChild(existingTag);
      }
      existingTag.content = tag.content;
    });

    // Add robots meta
    let robots = document.querySelector('meta[name="robots"]') as HTMLMetaElement;
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.appendChild(robots);
    }
    robots.content = 'index, follow';

    // Add JSON-LD structured data for FAQs
    const faqJsonLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How does LetsMetrix' Marketing Slogan Generator work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our Marketing Slogan Generator uses advanced AI technology to analyze your business description and create compelling marketing slogans. It considers your chosen tone, language, and style preferences to generate personalized slogans that match your brand identity."
          }
        },
        {
          "@type": "Question",
          "name": "How many marketing slogans can I generate at once?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can generate between 3 to 10 marketing slogan variants in a single request. This gives you multiple options to choose from while keeping the results focused and manageable."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use the generated marketing slogans for commercial purposes?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, you can use the generated marketing slogans for your business, marketing campaigns, and commercial projects. However, we recommend checking for trademark conflicts and ensuring the slogan aligns with your brand before final use."
          }
        },
        {
          "@type": "Question",
          "name": "What makes a good marketing slogan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A good marketing slogan is memorable, concise, and clearly communicates your brand's value proposition. It should be easy to remember, reflect your brand personality, and resonate with your target audience. Our AI considers these factors when generating suggestions."
          }
        }
      ]
    };

    // Add HowTo JSON-LD
    const howToJsonLd = {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "How to Write a Marketing Slogan",
      "description": "Step-by-step guide to creating effective marketing slogans for your business",
      "step": [
        {
          "@type": "HowToStep",
          "name": "Keep it short and memorable",
          "text": "Effective marketing slogans are typically 3-6 words long. Short phrases are easier to remember and repeat."
        },
        {
          "@type": "HowToStep",
          "name": "Highlight your unique value proposition",
          "text": "Focus on what makes your product or service different from competitors. Your slogan should communicate your key benefit."
        },
        {
          "@type": "HowToStep",
          "name": "Make it emotionally appealing",
          "text": "Great marketing slogans connect with emotions. Use words that evoke feelings relevant to your brand and audience."
        },
        {
          "@type": "HowToStep",
          "name": "Ensure it's easy to pronounce",
          "text": "Your marketing slogan should roll off the tongue easily. Avoid complex words or difficult pronunciation."
        },
        {
          "@type": "HowToStep",
          "name": "Test with your target audience",
          "text": "Before finalizing your marketing slogan, test it with potential customers to ensure it resonates and is memorable."
        }
      ]
    };

    // Insert JSON-LD scripts
    const existingFaqScript = document.querySelector('script[type="application/ld+json"][data-schema="faq"]');
    if (existingFaqScript) {
      existingFaqScript.textContent = JSON.stringify(faqJsonLd);
    } else {
      const faqScript = document.createElement('script');
      faqScript.type = 'application/ld+json';
      faqScript.setAttribute('data-schema', 'faq');
      faqScript.textContent = JSON.stringify(faqJsonLd);
      document.head.appendChild(faqScript);
    }

    const existingHowToScript = document.querySelector('script[type="application/ld+json"][data-schema="howto"]');
    if (existingHowToScript) {
      existingHowToScript.textContent = JSON.stringify(howToJsonLd);
    } else {
      const howToScript = document.createElement('script');
      howToScript.type = 'application/ld+json';
      howToScript.setAttribute('data-schema', 'howto');
      howToScript.textContent = JSON.stringify(howToJsonLd);
      document.head.appendChild(howToScript);
    }
  }, []);

  const handleResults = (newResults: SloganResponse) => {
    setResults(newResults);
  };

  const handleLoading = (loading: boolean) => {
    setIsLoading(loading);
  };

  return (
    <div className="gradient-bg min-h-screen text-slogan-fg font-sans">
      <Navigation />
      
      {/* Table of Contents - Quick Jump Menu */}
      <div className="px-6 py-4 border-b border-slogan-border bg-slogan-bg/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-4 text-sm">
            <a href="#marketing-slogan-generator" className="text-slogan-accent hover:text-slogan-accent-90 transition-colors">Marketing Slogan Generator</a>
            <span className="text-slogan-muted">•</span>
            <a href="#how-it-works" className="text-slogan-muted hover:text-slogan-fg transition-colors">How It Works</a>
            <span className="text-slogan-muted">•</span>
            <a href="#how-to-write" className="text-slogan-muted hover:text-slogan-fg transition-colors">How to Write</a>
            <span className="text-slogan-muted">•</span>
            <a href="#examples" className="text-slogan-muted hover:text-slogan-fg transition-colors">Examples</a>
            <span className="text-slogan-muted">•</span>
            <a href="#faqs" className="text-slogan-muted hover:text-slogan-fg transition-colors">FAQs</a>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <main className="px-6 py-12 md:py-20">
        <div className="max-w-7xl mx-auto">
          <header className="text-center mb-12">
            <div className="text-sm text-slogan-muted mb-4" data-testid="text-breadcrumb">
              Marketing Tools / Marketing Slogan Generator
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight" data-testid="text-main-title">
              Marketing Slogan Generator – Create Memorable <span className="text-slogan-accent">Marketing Slogans</span>
            </h1>
            <p className="text-lg md:text-xl text-slogan-muted max-w-3xl mx-auto mb-6" data-testid="text-subtitle">
              Generate winning marketing slogans in seconds with our free AI-powered Marketing Slogan Generator. Create compelling brand taglines, advertising slogans, and campaign messages that resonate with your target audience and boost conversions.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-slogan-muted">
              <span>✓ Free Marketing Slogan Generator</span>
              <span>✓ AI-Powered Creativity</span>
              <span>✓ Multiple Language Support</span>
              <span>✓ Instant Results</span>
            </div>
          </header>

          {/* Main Content Grid */}
          <section id="marketing-slogan-generator" className="grid lg:grid-cols-2 gap-12 items-start mb-16">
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
          </section>
        </div>
      </main>

      {/* How It Works Section */}
      <section id="how-it-works" className="px-6 py-16 border-t border-slogan-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-slogan-fg">
              How Our Marketing Slogan Generator Works
            </h2>
            <p className="text-lg text-slogan-muted max-w-2xl mx-auto">
              Our AI-powered marketing slogan generator uses advanced algorithms to create compelling slogans tailored to your business
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-12 h-12 bg-slogan-accent-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-slogan-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2 text-slogan-fg">1. Describe Your Business</h3>
              <p className="text-slogan-muted">
                Enter details about your business, product, or service to help our AI understand your brand
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-12 h-12 bg-slogan-accent-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-slogan-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2 text-slogan-fg">2. Choose Your Style</h3>
              <p className="text-slogan-muted">
                Select the tone, language, and number of marketing slogan variants you want to generate
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-12 h-12 bg-slogan-accent-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-slogan-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2 text-slogan-fg">3. Get Instant Marketing Slogans</h3>
              <p className="text-slogan-muted">
                Receive multiple creative marketing slogans with optional explanations to help you choose the best one
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to Write a Marketing Slogan Section */}
      <section id="how-to-write" className="px-6 py-16 bg-slogan-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-slogan-fg">
              How to Write a Marketing Slogan: Step-by-Step Guide
            </h2>
            <p className="text-lg text-slogan-muted max-w-2xl mx-auto">
              Learn the essential steps to create effective marketing slogans that capture attention and drive results
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-slogan-bg rounded-lg p-6 border border-slogan-border">
              <h3 className="font-semibold text-lg mb-3 text-slogan-accent">Keep It Short and Memorable</h3>
              <p className="text-slogan-muted">
                Effective marketing slogans are typically 3-6 words long. Short phrases are easier to remember and repeat, making them more powerful for brand recall.
              </p>
            </div>

            <div className="bg-slogan-bg rounded-lg p-6 border border-slogan-border">
              <h3 className="font-semibold text-lg mb-3 text-slogan-accent">Highlight Your Unique Value</h3>
              <p className="text-slogan-muted">
                Focus on what makes your product or service different from competitors. Your marketing slogan should communicate your key benefit clearly.
              </p>
            </div>

            <div className="bg-slogan-bg rounded-lg p-6 border border-slogan-border">
              <h3 className="font-semibold text-lg mb-3 text-slogan-accent">Make It Emotionally Appealing</h3>
              <p className="text-slogan-muted">
                Great marketing slogans connect with emotions. Use words that evoke feelings relevant to your brand and target audience.
              </p>
            </div>

            <div className="bg-slogan-bg rounded-lg p-6 border border-slogan-border">
              <h3 className="font-semibold text-lg mb-3 text-slogan-accent">Ensure Easy Pronunciation</h3>
              <p className="text-slogan-muted">
                Your marketing slogan should roll off the tongue easily. Avoid complex words or difficult pronunciation that might confuse customers.
              </p>
            </div>

            <div className="bg-slogan-bg rounded-lg p-6 border border-slogan-border">
              <h3 className="font-semibold text-lg mb-3 text-slogan-accent">Test with Your Audience</h3>
              <p className="text-slogan-muted">
                Before finalizing your marketing slogan, test it with potential customers to ensure it resonates and is memorable for your target market.
              </p>
            </div>

            <div className="bg-slogan-bg rounded-lg p-6 border border-slogan-border">
              <h3 className="font-semibold text-lg mb-3 text-slogan-accent">Stay Consistent with Brand</h3>
              <p className="text-slogan-muted">
                Your marketing slogan should align with your overall brand voice and messaging strategy to create a cohesive brand experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Marketing Slogan Examples Section */}
      <section id="examples" className="px-6 py-16 border-t border-slogan-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-slogan-fg">
              Best Marketing Slogan Examples by Industry
            </h2>
            <p className="text-lg text-slogan-muted max-w-2xl mx-auto">
              Get inspired by these successful marketing slogans across different industries
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-slogan-surface rounded-lg p-6 border border-slogan-surface">
              <h3 className="font-semibold text-lg mb-4 text-slogan-accent">Technology</h3>
              <ul className="space-y-2 text-slogan-muted">
                <li>• "Think Different" - Apple</li>
                <li>• "Just Do It" - Nike</li>
                <li>• "Innovation that Excites"</li>
                <li>• "Technology Made Simple"</li>
                <li>• "Future-Ready Solutions"</li>
              </ul>
            </div>

            <div className="bg-slogan-surface rounded-lg p-6 border border-slogan-surface">
              <h3 className="font-semibold text-lg mb-4 text-slogan-accent">Food & Beverage</h3>
              <ul className="space-y-2 text-slogan-muted">
                <li>• "I'm Lovin' It" - McDonald's</li>
                <li>• "Taste the Feeling" - Coca-Cola</li>
                <li>• "Fresh from Farm to Table"</li>
                <li>• "Quality You Can Taste"</li>
                <li>• "Naturally Delicious"</li>
              </ul>
            </div>

            <div className="bg-slogan-surface rounded-lg p-6 border border-slogan-surface">
              <h3 className="font-semibold text-lg mb-4 text-slogan-accent">Financial Services</h3>
              <ul className="space-y-2 text-slogan-muted">
                <li>• "What's in Your Wallet?"</li>
                <li>• "Banking Made Easy"</li>
                <li>• "Your Financial Future"</li>
                <li>• "Trust. Reliability. Growth."</li>
                <li>• "Smart Money Solutions"</li>
              </ul>
            </div>

            <div className="bg-slogan-surface rounded-lg p-6 border border-slogan-surface">
              <h3 className="font-semibold text-lg mb-4 text-slogan-accent">Healthcare</h3>
              <ul className="space-y-2 text-slogan-muted">
                <li>• "Caring for Life"</li>
                <li>• "Health First, Always"</li>
                <li>• "Wellness Starts Here"</li>
                <li>• "Trusted Healthcare Partner"</li>
                <li>• "Your Health, Our Priority"</li>
              </ul>
            </div>

            <div className="bg-slogan-surface rounded-lg p-6 border border-slogan-surface">
              <h3 className="font-semibold text-lg mb-4 text-slogan-accent">Automotive</h3>
              <ul className="space-y-2 text-slogan-muted">
                <li>• "Built Ford Tough"</li>
                <li>• "The Ultimate Driving Machine"</li>
                <li>• "Drive the Difference"</li>
                <li>• "Performance Redefined"</li>
                <li>• "Where Innovation Meets Road"</li>
              </ul>
            </div>

            <div className="bg-slogan-surface rounded-lg p-6 border border-slogan-surface">
              <h3 className="font-semibold text-lg mb-4 text-slogan-accent">Retail & E-commerce</h3>
              <ul className="space-y-2 text-slogan-muted">
                <li>• "Save Money. Live Better."</li>
                <li>• "Shop Smart, Save More"</li>
                <li>• "Quality at Every Price"</li>
                <li>• "Your Style, Your Choice"</li>
                <li>• "Shopping Made Simple"</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-slogan-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-slogan-fg mb-4">Marketing Tools</h4>
              <ul className="space-y-2 text-slogan-muted">
                <li><a href="#marketing-slogan-generator" className="hover:text-slogan-accent transition-colors">Marketing Slogan Generator</a></li>
                <li><a href="#how-it-works" className="hover:text-slogan-accent transition-colors">How It Works</a></li>
                <li><a href="#examples" className="hover:text-slogan-accent transition-colors">Slogan Examples</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slogan-fg mb-4">Resources</h4>
              <ul className="space-y-2 text-slogan-muted">
                <li><a href="#how-to-write" className="hover:text-slogan-accent transition-colors">How to Write Marketing Slogans</a></li>
                <li><a href="#faqs" className="hover:text-slogan-accent transition-colors">FAQs</a></li>
                <li><a href="#" className="hover:text-slogan-accent transition-colors">Marketing Guide</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slogan-fg mb-4">Features</h4>
              <ul className="space-y-2 text-slogan-muted">
                <li>✓ Free Marketing Slogan Generator</li>
                <li>✓ AI-Powered Technology</li>
                <li>✓ Multiple Languages</li>
                <li>✓ Instant Results</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slogan-fg mb-4">LetsMetrix</h4>
              <ul className="space-y-2 text-slogan-muted">
                <li><a href="#" className="hover:text-slogan-accent transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-slogan-accent transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-slogan-accent transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="text-center pt-8 border-t border-slogan-border">
            <p className="text-slogan-muted" data-testid="text-footer">
              © 2024 LetsMetrix. Marketing Slogan Generator - Create winning marketing slogans with AI technology and smart analytics to help your brand stand out.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
