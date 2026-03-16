const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// In-memory dev store
const users = [];
const workouts = [];

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Gym API is running' });
});

app.post('/api/auth/register', (req, res) => {
  const { email, password, name } = req.body;
  if (!email || !password || !name) return res.status(400).json({ message: 'Missing fields' });
  const existing = users.find(u => u.email === email);
  if (existing) return res.status(409).json({ message: 'Email already exists' });
  const id = Date.now().toString();
  const user = { id, email, name, password, goals: [], metrics: {}, createdAt: new Date() };
  users.push(user);
  res.status(201).json({ user: { id, email, name } });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  res.json({ user: { id: user.id, email: user.email, name: user.name } });
});

app.get('/api/dashboard', (req, res) => {
  res.json({
    workouts: workouts.slice(-5),
    recommendations: [
      {id: 'r1', text: 'Try a HIIT session today.'},
      {id: 'r2', text: 'Stay hydrated and add 20g protein.'}
    ]
  });
});

app.get('/api/workouts', (req, res) => {
  res.json(workouts);
});

app.post('/api/workouts', (req, res) => {
  const { userId, type, duration, calories, notes, date } = req.body;
  if (!userId || !type || !duration) return res.status(400).json({ message: 'Missing workout fields' });
  const newWorkout = { id: Date.now().toString(), userId, type, duration, calories: calories || 0, notes: notes || '', date: date || new Date().toISOString() };
  workouts.push(newWorkout);
  res.status(201).json(newWorkout);
});

app.get('/api/calendar', (req, res) => {
  const calendar = workouts.map(w => ({ date: w.date, title: w.type, duration: w.duration }));
  res.json(calendar);
});

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Gym backend running on http://localhost:${port}`);
});
