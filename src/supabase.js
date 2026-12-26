import { createClient } from '@supabase/supabase-js'

// The publishable key is meant to be public: supabase/schema.sql decides what it can do.
// Never put a secret or service_role key in this project's front end.
export const supabase = createClient(
  'https://ypszwstvnuhupwcmrprl.supabase.co',
  'sb_publishable_q3jcRKTMDx_rfGQ93fICiQ_iOdFG0GM',
)
