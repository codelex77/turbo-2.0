import { Request, Response } from 'express';
import { supabase } from '../config/supabase';
import { AIService } from '../services/ai.service';

export const createChat = async (req: Request, res: Response) => {
  const { userId, title } = req.body;
  const { data, error } = await supabase
    .from('chats')
    .insert([{ user_id: userId, title: title || 'New Chat' }])
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json(data);
};

export const getChats = async (req: Request, res: Response) => {
  const { userId } = req.query;
  const { data, error } = await supabase
    .from('chats')
    .select('*')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false });

  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
};

export const sendMessage = async (req: Request, res: Response) => {
  const { chatId, content, userId } = req.body;

  // 1. Save user message
  const { error: msgError } = await supabase
    .from('messages')
    .insert([{ chat_id: chatId, role: 'user', content }]);

  if (msgError) return res.status(400).json({ error: msgError.message });

  // 2. Get history for AI
  const { data: history } = await supabase
    .from('messages')
    .select('role, content')
    .eq('chat_id', chatId)
    .order('created_at', { ascending: true });

  const aiMessages = history?.map(m => ({ role: m.role, content: m.content })) || [];

  // 3. Generate AI response (Streaming in a real app, here we might simplify or handle stream)
  // For simplicity in this demo, let's handle the non-streaming response first or mock it
  try {
    const stream = await AIService.generateChatResponse(aiMessages);
    
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    let fullContent = '';
    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || '';
      fullContent += content;
      res.write(`data: ${JSON.stringify({ content })}\n\n`);
    }

    // Save AI message after stream ends
    await supabase
      .from('messages')
      .insert([{ chat_id: chatId, role: 'assistant', content: fullContent }]);

    res.write('data: [DONE]\n\n');
    res.end();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
