const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const Project = require('./models/project');
const Skill = require('./models/skill');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio';
const port = process.env.PORT || 4000;

const seedData = async () => {
  const projectCount = await Project.countDocuments();
  const skillCount = await Skill.countDocuments();

  if (projectCount === 0) {
    await Project.create([
      {
        title: 'Portfolio Website',
        description: 'A full-stack portfolio site built with Express, MongoDB, and vanilla JavaScript.',
        imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
        projectUrl: 'https://github.com/yourusername/portfolio',
        techStack: ['Node.js', 'Express', 'MongoDB', 'HTML', 'CSS', 'JavaScript']
      },
      {
        title: 'Task Manager API',
        description: 'REST API for task management with authentication and MongoDB persistence.',
        imageUrl: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
        projectUrl: 'https://github.com/yourusername/task-manager',
        techStack: ['Node.js', 'Express', 'MongoDB']
      },
      {
        title: 'React Dashboard',
        description: 'Dashboard interface with charts and interactive controls using React.',
        imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
        projectUrl: 'https://github.com/yourusername/react-dashboard',
        techStack: ['React', 'CSS', 'API']
      }
    ]);
    console.log('Seeded default projects');
  }

  if (skillCount === 0) {
    await Skill.create([
      { name: 'JavaScript', level: 'Advanced' },
      { name: 'Node.js', level: 'Advanced' },
      { name: 'Express', level: 'Advanced' },
      { name: 'MongoDB', level: 'Intermediate' },
      { name: 'HTML & CSS', level: 'Advanced' },
      { name: 'React', level: 'Intermediate' }
    ]);
    console.log('Seeded default skills');
  }
};

mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(async () => {
    console.log('Connected to MongoDB');
    await seedData();
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
  });

app.get('/api/projects', async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to fetch projects' });
  }
});

app.get('/api/skills', async (req, res) => {
  try {
    const skills = await Skill.find().sort({ name: 1 });
    res.json(skills);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to fetch skills' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
