import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { sloganRequestSchema, type SloganResponse, type GeneratedSlogan } from "@shared/schema";
import OpenAI from "openai";

// Initialize OpenAI client
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key" 
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Generate slogans endpoint
  app.post("/api/slogans/generate", async (req, res) => {
    try {
      const validatedData = sloganRequestSchema.parse(req.body);
      
      const { businessDescription, language, variants, explainMeaning, tone } = validatedData;

      // Prepare prompt for OpenAI
      const systemPrompt = `You are a creative marketing expert specializing in slogan creation. Generate ${variants} unique, memorable marketing slogans for the given business description. Each slogan should be catchy, concise (5-8 words ideal), and capture the essence of the brand.

${explainMeaning ? 'For each slogan, provide a brief explanation of its meaning and marketing strategy.' : ''}

Respond with a JSON object in this exact format:
{
  "slogans": [
    {
      "text": "The actual slogan here",
      ${explainMeaning ? '"explanation": "Brief explanation of the slogan meaning and strategy"' : ''}
    }
  ]
}`;

      const userPrompt = `Business/Product Description: ${businessDescription}

Language: ${language === 'en' ? 'English' : language}
Number of variants: ${variants}
${explainMeaning ? 'Include explanations for each slogan.' : 'Only provide the slogan text.'}`;

      // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        response_format: { type: "json_object" },
        temperature: 0.8,
        max_tokens: 1500,
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      
      if (!result.slogans || !Array.isArray(result.slogans)) {
        throw new Error("Invalid response format from OpenAI");
      }

      // Save to storage
      await storage.saveSlogan({
        businessDescription,
        language,
        variants,
        explainMeaning: explainMeaning.toString(),
        tone,
      });

      const response_data: SloganResponse = {
        slogans: result.slogans
      };

      res.json(response_data);
    } catch (error) {
      console.error("Error generating slogans:", error);
      
      if (error instanceof Error) {
        if (error.message.includes("Invalid response format")) {
          res.status(500).json({ 
            message: "Failed to generate slogans. Please try again with a more detailed business description." 
          });
        } else if (error.name === "ZodError") {
          res.status(400).json({ 
            message: "Invalid input. Please check your business description and try again." 
          });
        } else {
          res.status(500).json({ 
            message: "Failed to generate slogans. Please check your OpenAI API key and try again." 
          });
        }
      } else {
        res.status(500).json({ 
          message: "An unexpected error occurred. Please try again." 
        });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
