const { createClient } = require('@supabase/supabase-js');

require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function test() {
  console.log("Testing Supabase connection...");
  
  // Just testing connection and table existence
  const { data, error } = await supabase.from('profiles').select('count', { count: 'exact', head: true });
  console.log("Profiles check:", error || "Success");

  const { data: wData, error: wError } = await supabase.from('wardrobe_items').select('count', { count: 'exact', head: true });
  console.log("Wardrobe check:", wError || "Success");
}

test();
