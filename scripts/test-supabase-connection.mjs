const SUPABASE_SECRET_KEY = 'sb_secret_9VUwqcdU1cJFokw5O5fP4A_XgJxYuPp';

async function testManagement() {
  try {
    const res = await fetch('https://api.supabase.com/v1/projects/outhjcdpjteasexsjaft/database/query', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SUPABASE_SECRET_KEY}`
      },
      body: JSON.stringify({ query: 'SELECT 1;' })
    });
    console.log('Management API status:', res.status, res.statusText);
    console.log('Body:', await res.text());
  } catch (e) {
    console.log('Error:', e.message);
  }
}

testManagement();
