import { createClient } from "@supabase/supabase-js";

const supabaseUrl = 'https://gpqzhccktlrtmlfbxazl.supabase.co'
const supabaseAnnoykey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdwcXpoY2NrdGxydG1sZmJ4YXpsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMzMTg1NTEsImV4cCI6MjA2ODg5NDU1MX0.8JftBGG3wqNFQeswY4kpyVCHiRa2Q4qGca3Ha0776K0'

export const supabase = createClient(supabaseUrl, supabaseAnnoykey)