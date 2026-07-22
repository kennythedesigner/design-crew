import { createClient } from '@supabase/supabase-js';

const URL = 'https://rsvudyuesmaeabbnfjbo.supabase.co/';
const API_KEY = 'sb_publishable__nRsVr4KzALs9Z7NFy9UPA_Lo5e3n68';

export const supabase = createClient(URL, API_KEY);