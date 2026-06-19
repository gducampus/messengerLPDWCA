import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const SUPABASE_URL = 'https://ajykapcrrvszfzjxikxn.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_xWeULFPLjZVWOATUH8YoKQ_ADZScUeV'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
