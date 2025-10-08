import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://bxopukgythxdekmaeght.supabase.co'
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ4b3B1a2d5dGh4ZGVrbWFlZ2h0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkyOTY5ODUsImV4cCI6MjA3NDg3Mjk4NX0.UH7WTMrl0K1X52luf3nOMioucXmbvx3oDn9M_TFpPmE"
 export const supabase = createClient(supabaseUrl, supabaseKey)
 console.log(supabase)