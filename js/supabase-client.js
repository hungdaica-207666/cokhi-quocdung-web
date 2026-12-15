const SUPABASE_URL = "https://tujoigdhqxmwabokgyqo.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR1am9pZ2RocXhtd2Fib2tneXFvIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5Njg5MDk3OSwiZXhwIjoyMTEyNDY2OTc5fQ.q8eVHAMffZ6i3svjtL1X0TZD0LzwqMHnCSzveSbNtqo";

// Khởi tạo đối tượng kết nối Supabase dùng chung cho toàn bộ trang web
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);