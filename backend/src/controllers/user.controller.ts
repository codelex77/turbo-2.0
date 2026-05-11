import { Request, Response } from 'express';
import { supabase } from '../config/supabase';

export const getProfile = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
};

export const updateProfile = async (req: Request, res: Response) => {
  const userId = (req as any).user.id;
  const { fullName, avatarUrl } = req.body;

  const { data, error } = await supabase
    .from('users')
    .update({ full_name: fullName, avatar_url: avatarUrl })
    .eq('id', userId)
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
};
