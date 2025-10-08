import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Load environment variables
const PORT = process.env.PORT || 5000;
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_KEY;

// ✅ Initialize Supabase client
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// 🧪 Test route
app.get('/', (req, res) => {
  res.send('✅ Server is running successfully!');
});

// 👥 Get all users
app.get('/users', async (req, res) => {
  try {
    console.log('Fetching users from Supabase...');
    const { data, error } = await supabase.from('users').select('*');
    if (error) throw error;

    console.log('Users fetched successfully:', data);
    res.json(data);
  } catch (err) {
    console.error('Error fetching users:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ➕ Add a new user
app.post('/users', async (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  try {
    console.log('Inserting user into Supabase:', { name, email });
    const { data, error } = await supabase.from('users').insert([{ name, email }]);
    if (error) throw error;

    console.log('User inserted:', data);
    res.status(201).json(data);
  } catch (err) {
    console.error('Error inserting user:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ❌ Catch-all for undefined routes
app.use((req, res) => {
  console.log('Requested URL not found:', req.url);
  res.status(404).send('Route not found');
});

// 🚀 Start the server
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
