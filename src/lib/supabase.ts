import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://wrnyeppffiawwelmrbge.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndybnllcHBmZmlhd3dlbG1yYmdlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkxNTg5NTMsImV4cCI6MjA5NDczNDk1M30.SBK-wRyOKt6gI943-zJXD1CggYL49jJrT3KJaEAdgJA';

export const supabase = createClient(supabaseUrl, supabaseKey);

export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  badge: string;
  in_stock: boolean;
  image_url: string;
  image_url2?: string;
  image_url3?: string;
  image_url4?: string;
  image_url5?: string;
  created_at: string;
};
