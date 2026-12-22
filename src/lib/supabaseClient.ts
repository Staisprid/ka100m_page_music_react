import { createClient } from '@supabase/supabase-js';

// Значения публичные: publishable key так и задуман для браузера.
// Секретный service_role key здесь НЕ хранится и не должен.
const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://ctqpjhzpjefifnhemmmb.supabase.co';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_6gllUXf_KS4NbV_5V-Rgjw_IedrwjtE';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);