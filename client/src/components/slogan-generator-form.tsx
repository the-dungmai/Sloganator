import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, FileText, ChevronDown } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { SloganRequest, SloganResponse } from "@shared/schema";

interface SloganGeneratorFormProps {
  onResults: (results: SloganResponse) => void;
  onLoading: (loading: boolean) => void;
}

export default function SloganGeneratorForm({ onResults, onLoading }: SloganGeneratorFormProps) {
  const [businessDescription, setBusinessDescription] = useState("");
  const [language, setLanguage] = useState("en");
  const [variants, setVariants] = useState(5);
  const [explainMeaning, setExplainMeaning] = useState(false);
  const [tone, setTone] = useState("formal");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const generateSlogansMutation = useMutation({
    mutationFn: async (data: SloganRequest): Promise<SloganResponse> => {
      const response = await apiRequest("POST", "/api/slogans/generate", data);
      return response.json();
    },
    onSuccess: (data) => {
      onResults(data);
      onLoading(false);
      toast({
        title: "Slogans Generated!",
        description: `Successfully generated ${data.slogans.length} creative slogans for your business.`,
      });
    },
    onError: (error) => {
      onLoading(false);
      toast({
        title: "Generation Failed",
        description: error instanceof Error ? error.message : "Failed to generate slogans. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!businessDescription.trim()) {
      toast({
        title: "Business Description Required",
        description: "Please describe your business, product, or service to generate slogans.",
        variant: "destructive",
      });
      return;
    }

    if (businessDescription.length < 10) {
      toast({
        title: "Description Too Short",
        description: "Please provide a more detailed description (at least 10 characters).",
        variant: "destructive",
      });
      return;
    }

    onLoading(true);
    generateSlogansMutation.mutate({
      businessDescription: businessDescription.trim(),
      language,
      variants,
      explainMeaning,
      tone,
    });
  };

  const characterCount = businessDescription.length;

  return (
    <div className="bg-slogan-bg dark:bg-slogan-secondary rounded-xl p-8 shadow-xl border border-slogan-border">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Business Description Input */}
        <div>
          <Label className="block text-slogan-fg font-medium mb-3">I want a slogan for...</Label>
          <div className="relative">
            <span className="absolute left-3 top-3 text-slogan-muted">$</span>
            <Textarea 
              className="w-full pl-8 pr-4 py-3 border border-slogan-border rounded-lg focus:ring-2 focus:ring-slogan-accent focus:border-transparent resize-none h-32 text-slogan-fg placeholder-slogan-muted bg-slogan-bg dark:bg-slogan-secondary"
              placeholder="Describe your business, product, or service..."
              value={businessDescription}
              onChange={(e) => setBusinessDescription(e.target.value)}
              maxLength={2048}
              data-testid="textarea-business-description"
            />
            <div className="absolute bottom-3 right-3 text-xs text-slogan-muted">
              <span data-testid="text-character-count">{characterCount}</span>/2048
            </div>
          </div>
        </div>

        {/* Controls Row */}
        <div className="grid md:grid-cols-3 gap-4">
          {/* Language Selection */}
          <div>
            <Label className="block text-slogan-fg font-medium mb-2">Language</Label>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="w-full text-slogan-fg bg-slogan-bg dark:bg-slogan-secondary border-slogan-border" data-testid="select-language">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="es">Spanish</SelectItem>
                <SelectItem value="fr">French</SelectItem>
                <SelectItem value="de">German</SelectItem>
                <SelectItem value="it">Italian</SelectItem>
                <SelectItem value="pt">Portuguese</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Variants Count */}
          <div>
            <Label className="block text-slogan-fg font-medium mb-2">Variants</Label>
            <Select value={variants.toString()} onValueChange={(value) => setVariants(parseInt(value))}>
              <SelectTrigger className="w-full text-slogan-fg bg-slogan-bg dark:bg-slogan-secondary border-slogan-border" data-testid="select-variants">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3">3 variants</SelectItem>
                <SelectItem value="5">5 variants</SelectItem>
                <SelectItem value="10">10 variants</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Explain Meaning Toggle */}
          <div>
            <Label className="block text-slogan-fg font-medium mb-2">Options</Label>
            <div className="flex items-center space-x-3 mt-3">
              <label className="toggle-switch">
                <input 
                  type="checkbox" 
                  checked={explainMeaning}
                  onChange={(e) => setExplainMeaning(e.target.checked)}
                  data-testid="checkbox-explain-meaning"
                />
                <span className="toggle-slider"></span>
              </label>
              <span className="text-slogan-fg">Explain meaning</span>
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <Button 
          type="submit" 
          className="w-full bg-slogan-accent hover:bg-slogan-accent-90 text-slogan-accent-fg font-semibold py-4 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 group"
          disabled={generateSlogansMutation.isPending}
          data-testid="button-generate"
        >
          <Sparkles className="w-5 h-5" />
          <span>
            {generateSlogansMutation.isPending ? "Generating..." : "Generate Slogan Ideas"}
          </span>
        </Button>
      </form>

      {/* Writing Tone Selector */}
      <div className="mt-6 pt-6 border-t border-slogan-border">
        <div className="flex items-center space-x-3">
          <div className="flex-1">
            <Label className="block text-slogan-fg font-medium mb-2">Writing tone</Label>
            <Select value={tone} onValueChange={setTone}>
              <SelectTrigger className="w-full text-slogan-fg bg-slogan-bg dark:bg-slogan-secondary border-slogan-border" data-testid="select-tone">
                <div className="flex items-center space-x-2">
                  <FileText className="w-4 h-4" />
                  <SelectValue />
                </div>
              </SelectTrigger>
              <SelectContent className="max-h-64 overflow-y-auto">
                <SelectItem value="formal">
                  <div className="flex items-center space-x-2">
                    <span>🏛️</span>
                    <span>Formal</span>
                  </div>
                </SelectItem>
                <SelectItem value="friendly">
                  <div className="flex items-center space-x-2">
                    <span>😊</span>
                    <span>Friendly</span>
                  </div>
                </SelectItem>
                <SelectItem value="casual">
                  <div className="flex items-center space-x-2">
                    <span>😎</span>
                    <span>Casual</span>
                  </div>
                </SelectItem>
                <SelectItem value="professional">
                  <div className="flex items-center space-x-2">
                    <span>💼</span>
                    <span>Professional</span>
                  </div>
                </SelectItem>
                <SelectItem value="diplomatic">
                  <div className="flex items-center space-x-2">
                    <span>🤝</span>
                    <span>Diplomatic</span>
                  </div>
                </SelectItem>
                <SelectItem value="confident">
                  <div className="flex items-center space-x-2">
                    <span>💪</span>
                    <span>Confident</span>
                  </div>
                </SelectItem>
                <SelectItem value="middle-school">
                  <div className="flex items-center space-x-2">
                    <span>📚</span>
                    <span>Middle school</span>
                  </div>
                </SelectItem>
                <SelectItem value="high-school">
                  <div className="flex items-center space-x-2">
                    <span>🎓</span>
                    <span>High school</span>
                  </div>
                </SelectItem>
                <SelectItem value="academic">
                  <div className="flex items-center space-x-2">
                    <span>🎓</span>
                    <span>Academic</span>
                  </div>
                </SelectItem>
                <SelectItem value="simplified">
                  <div className="flex items-center space-x-2">
                    <span>📄</span>
                    <span>Simplified</span>
                  </div>
                </SelectItem>
                <SelectItem value="vivid">
                  <div className="flex items-center space-x-2">
                    <span>🦄</span>
                    <span>Vivid</span>
                  </div>
                </SelectItem>
                <SelectItem value="empathetic">
                  <div className="flex items-center space-x-2">
                    <span>🤗</span>
                    <span>Empathetic</span>
                  </div>
                </SelectItem>
                <SelectItem value="luxury">
                  <div className="flex items-center space-x-2">
                    <span>💎</span>
                    <span>Luxury</span>
                  </div>
                </SelectItem>
                <SelectItem value="engaging">
                  <div className="flex items-center space-x-2">
                    <span>👍</span>
                    <span>Engaging</span>
                  </div>
                </SelectItem>
                <SelectItem value="direct">
                  <div className="flex items-center space-x-2">
                    <span>🔥</span>
                    <span>Direct</span>
                  </div>
                </SelectItem>
                <SelectItem value="persuasive">
                  <div className="flex items-center space-x-2">
                    <span>🎯</span>
                    <span>Persuasive</span>
                  </div>
                </SelectItem>
                <SelectItem value="custom">
                  <div className="flex items-center space-x-2">
                    <span>🧩</span>
                    <span>Custom...</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
}
