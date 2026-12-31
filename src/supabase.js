import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL  = 'https://cxpydnchumwvemvhyetm.supabase.co'
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_f5CIAMHtOII49GD2gXMOKA_Q_jP03EV' // public by design

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
