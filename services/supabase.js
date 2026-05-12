import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://casehzzhltphwejjdlyl.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_6ATaFzVPAyr8galLDJYj3A_YFjG2DZD';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);