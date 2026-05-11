import { Request, Response } from 'express';
import { AIService } from '../services/ai.service';

export const generateImage = async (req: Request, res: Response) => {
  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ error: 'Prompt is required' });

  try {
    const imageUrl = await AIService.generateImage(prompt);
    res.json({ imageUrl });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const analyzeDocument = async (req: Request, res: Response) => {
  // Placeholder for document analysis logic
  res.json({ message: 'Document analysis started' });
};
