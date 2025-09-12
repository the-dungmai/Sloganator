import { useState } from "react";
import { Lightbulb, Copy, Info, Check, Zap, Globe, Brain, Type, Target, Megaphone, Palette, Cpu, HelpCircle, ChevronDown } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { SloganResponse } from "@shared/schema";

interface SloganResultsProps {
  results: SloganResponse | null;
  isLoading: boolean;
}

export default function SloganResults({ results, isLoading }: SloganResultsProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const { toast } = useToast();

  const copyToClipboard = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
      toast({
        title: "Copied!",
        description: "Slogan copied to clipboard",
      });
    } catch (error) {
      toast({
        title: "Copy Failed",
        description: "Failed to copy slogan to clipboard",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slogan-surface backdrop-blur-sm rounded-xl p-8 border border-slogan-surface">
        <h3 className="text-xl font-semibold mb-6 flex items-center space-x-2 text-slogan-fg">
          <Lightbulb className="w-5 h-5 text-slogan-accent" />
          <span>Generated Slogans</span>
        </h3>
        
        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-12" data-testid="loading-state">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slogan-accent"></div>
            <span className="ml-3 text-slogan-muted">Generating creative slogans...</span>
          </div>
        )}

        {/* Results List */}
        {results && !isLoading && (
          <div className="space-y-4" data-testid="results-container">
            {results.slogans.map((slogan, index) => (
              <div 
                key={index}
                className="bg-slogan-surface rounded-lg p-4 border border-slogan-surface hover:bg-slogan-surface-hover transition-colors group"
                data-testid={`card-slogan-${index}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 
                      className="font-medium text-lg mb-2 text-slogan-fg" 
                      data-testid={`text-slogan-${index}`}
                    >
                      "{slogan.text}"
                    </h4>
                    {slogan.explanation && (
                      <p 
                        className="text-slogan-muted text-sm leading-relaxed"
                        data-testid={`text-explanation-${index}`}
                      >
                        {slogan.explanation}
                      </p>
                    )}
                  </div>
                  <button 
                    className="opacity-0 group-hover:opacity-100 ml-4 p-2 hover:bg-slogan-surface-hover rounded-lg transition-all"
                    onClick={() => copyToClipboard(slogan.text, index)}
                    data-testid={`button-copy-${index}`}
                  >
                    {copiedIndex === index ? (
                      <Check className="w-4 h-4 text-slogan-accent" />
                    ) : (
                      <Copy className="w-4 h-4 text-slogan-muted" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!results && !isLoading && (
          <div className="text-center py-12" data-testid="empty-state">
            <Type className="w-12 h-12 text-slogan-muted mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2 text-slogan-fg">Ready to Create Amazing Slogans?</h3>
            <p className="text-slogan-muted">
              Enter your business description above and click generate to get started with AI-powered slogan creation.
            </p>
          </div>
        )}
      </div>

      {/* Tips Section */}
      <div className="bg-slogan-surface backdrop-blur-sm rounded-xl p-6 border border-slogan-surface">
        <h4 className="font-semibold mb-3 flex items-center space-x-2 text-slogan-fg">
          <Info className="w-4 h-4 text-slogan-accent" />
          <span>Tips for Great Slogans</span>
        </h4>
        <ul className="space-y-2 text-sm text-slogan-muted">
          <li className="flex items-start space-x-2">
            <Check className="w-4 h-4 text-slogan-accent mt-0.5 flex-shrink-0" />
            <span>Keep it short and memorable (5-8 words work best)</span>
          </li>
          <li className="flex items-start space-x-2">
            <Check className="w-4 h-4 text-slogan-accent mt-0.5 flex-shrink-0" />
            <span>Focus on your unique value proposition</span>
          </li>
          <li className="flex items-start space-x-2">
            <Check className="w-4 h-4 text-slogan-accent mt-0.5 flex-shrink-0" />
            <span>Use active language and strong verbs</span>
          </li>
          <li className="flex items-start space-x-2">
            <Check className="w-4 h-4 text-slogan-accent mt-0.5 flex-shrink-0" />
            <span>Make it relevant to your target audience</span>
          </li>
        </ul>
      </div>


      {/* Use Cases Section */}
      <div className="bg-slogan-surface backdrop-blur-sm rounded-xl p-8 border border-slogan-surface">
        <h2 className="text-2xl font-bold mb-6 text-slogan-fg">Use cases of LetsMetrix' Slogan Generator</h2>
        
        <div className="space-y-6">
          {/* Branding and Marketing */}
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-8 h-8 bg-slogan-accent-20 rounded-lg flex items-center justify-center mt-1">
              <Target className="w-4 h-4 text-slogan-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2 text-slogan-fg">Branding and marketing.</h3>
              <p className="text-slogan-muted leading-relaxed">
                LetsMetrix' Slogan Generator is an excellent tool for businesses and marketers looking to create compelling and memorable slogans for their brands, products, or marketing campaigns. It generates a wide range of slogan ideas based on keywords or brand attributes, helping to capture the essence of the brand and communicate its unique value proposition. This tool simplifies the creative process and enables businesses to develop impactful slogans that resonate with their target audience, leaving a lasting impression.
              </p>
            </div>
          </div>

          {/* Advertising and Campaigns */}
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-8 h-8 bg-slogan-accent-20 rounded-lg flex items-center justify-center mt-1">
              <Megaphone className="w-4 h-4 text-slogan-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2 text-slogan-fg">Advertising and campaigns.</h3>
              <p className="text-slogan-muted leading-relaxed">
                LetsMetrix' Slogan Generator is highly beneficial for advertisers and campaign managers who need catchy and attention-grabbing slogans for their advertising materials. It provides a constant stream of creative ideas that can be used in print ads, digital banners, social media campaigns, or TV commercials. By utilizing this tool, advertisers can craft slogans that evoke emotions, pique curiosity, and effectively convey the key message of their campaigns, enhancing brand recall and driving engagement.
              </p>
            </div>
          </div>

          {/* Personal and Creative Projects */}
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-8 h-8 bg-slogan-accent-20 rounded-lg flex items-center justify-center mt-1">
              <Palette className="w-4 h-4 text-slogan-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2 text-slogan-fg">Personal and creative projects.</h3>
              <p className="text-slogan-muted leading-relaxed">
                LetsMetrix' Slogan Generator is not limited to commercial use; it can also be utilized for personal or creative projects. Whether you're organizing an event, starting a personal blog, or working on a creative endeavor, this tool can help you generate slogans that encapsulate the spirit, theme, or purpose of your project. It sparks ideas and provides a starting point for developing memorable taglines or mottos that resonate with your audience and add a unique touch to your personal or creative ventures.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Technology Section */}
      <div className="bg-slogan-surface backdrop-blur-sm rounded-xl p-8 border border-slogan-surface">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-slogan-accent-20 rounded-lg flex items-center justify-center">
            <Cpu className="w-4 h-4 text-slogan-accent" />
          </div>
          <h2 className="text-2xl font-bold text-slogan-fg">The technology behind LetsMetrix' Slogan Generator</h2>
        </div>
        
        <p className="text-slogan-muted leading-relaxed">
          LetsMetrix' Slogan Generator uses a language model that learns patterns, grammar, and vocabulary from large amounts of text data – then uses that knowledge to generate human-like text based on a given prompt or input. The generated text combines both the model's learned information and its understanding of the input.
        </p>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="text-center p-4 bg-slogan-surface rounded-lg border border-slogan-surface">
          <div className="w-10 h-10 bg-slogan-accent-20 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Zap className="w-5 h-5 text-slogan-accent" />
          </div>
          <h3 className="font-semibold text-sm mb-1 text-slogan-fg">Instant Generation</h3>
          <p className="text-xs text-slogan-muted">
            Get multiple creative slogans in seconds
          </p>
        </div>

        <div className="text-center p-4 bg-slogan-surface rounded-lg border border-slogan-surface">
          <div className="w-10 h-10 bg-slogan-accent-20 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Globe className="w-5 h-5 text-slogan-accent" />
          </div>
          <h3 className="font-semibold text-sm mb-1 text-slogan-fg">Multiple Languages</h3>
          <p className="text-xs text-slogan-muted">
            Create slogans for global audiences
          </p>
        </div>

        <div className="text-center p-4 bg-slogan-surface rounded-lg border border-slogan-surface">
          <div className="w-10 h-10 bg-slogan-accent-20 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Brain className="w-5 h-5 text-slogan-accent" />
          </div>
          <h3 className="font-semibold text-sm mb-1 text-slogan-fg">AI Explanations</h3>
          <p className="text-xs text-slogan-muted">
            Understand the strategy behind each slogan
          </p>
        </div>
      </div>

      {/* FAQs Section */}
      <div id="faqs" className="bg-slogan-surface backdrop-blur-sm rounded-xl p-8 border border-slogan-surface">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-8 h-8 bg-slogan-accent-20 rounded-lg flex items-center justify-center">
            <HelpCircle className="w-4 h-4 text-slogan-accent" />
          </div>
          <h2 className="text-2xl font-bold text-slogan-fg">Frequently Asked Questions</h2>
        </div>
        
        <div className="space-y-4">
          {[
            {
              question: "How does LetsMetrix' Slogan Generator work?",
              answer: "Our slogan generator uses advanced AI technology to analyze your business description and create compelling slogans. It considers your chosen tone, language, and style preferences to generate personalized slogans that match your brand identity."
            },
            {
              question: "How many slogans can I generate at once?",
              answer: "You can generate between 3 to 10 slogan variants in a single request. This gives you multiple options to choose from while keeping the results focused and manageable."
            },
            {
              question: "Can I use the generated slogans for commercial purposes?",
              answer: "Yes, you can use the generated slogans for your business, marketing campaigns, and commercial projects. However, we recommend checking for trademark conflicts and ensuring the slogan aligns with your brand before final use."
            },
            {
              question: "What languages are supported?",
              answer: "Currently, we support 6 major languages: English, Spanish, French, German, Italian, and Portuguese. This allows you to create slogans for global audiences and international markets."
            },
            {
              question: "How can I get better results from the generator?",
              answer: "For best results, provide a detailed business description (at least 10 characters), choose the appropriate writing tone for your brand, and select the language that matches your target audience. The more specific your description, the more targeted your slogans will be."
            },
            {
              question: "Is there a limit to how many times I can use the tool?",
              answer: "You can use our slogan generator as many times as needed to find the perfect slogan for your business. Each generation provides fresh, creative ideas to help you find the ideal match."
            },
            {
              question: "Can I modify the generated slogans?",
              answer: "Absolutely! The generated slogans are starting points for your creativity. Feel free to modify, combine, or use them as inspiration to create the perfect slogan that represents your brand."
            },
            {
              question: "What makes a good slogan?",
              answer: "A good slogan is memorable, concise, and clearly communicates your brand's value proposition. It should be easy to remember, reflect your brand personality, and resonate with your target audience. Our AI considers these factors when generating suggestions."
            }
          ].map((faq, index) => (
            <div key={index} className="border border-slogan-surface rounded-lg">
              <button
                className="w-full flex items-center justify-between p-4 text-left hover:bg-slogan-surface-hover transition-colors"
                onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                data-testid={`button-faq-${index}`}
              >
                <h3 className="font-semibold text-slogan-fg pr-4">{faq.question}</h3>
                <ChevronDown 
                  className={`w-5 h-5 text-slogan-muted transition-transform ${
                    openFaqIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === index && (
                <div className="px-4 pb-4">
                  <p className="text-slogan-muted leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
