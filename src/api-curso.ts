import express, { Express, Request, Response } from 'express';
const app: Express = express();
const port: number = 3000;
app.use(express.json());

interface Course {
  id: number;
  title: string;
  description: string;
  durationHours: number;
  level: string;
}

let courses: Course[] = [];

app.get('/', (req: Request, res: Response) => {
  res.send('Bienvenidos a nuestra API REST con Express y TypeScript');
});

app.get('/courses', (req: Request, res: Response) => {
  let result = courses;
  const { id, title, description, durationHours, level } = req.query;

  if (id) {
    result = result.filter(c => c.id === Number(id));
  }

  if (title) {
    const text = String(title);
    result = result.filter(c => c.title.includes(text));
  }

  if (description) {
    const text = String(description);
    result = result.filter(c => c.description.includes(text));
  }

  if (durationHours) {
    const hours = Number(durationHours);
    result = result.filter(c => c.durationHours === hours);
  }

  if (level) {
    const lvl = String(level);
    result = result.filter(c => c.level === lvl);
  }

  res.status(200).json(result);
});

app.get('/courses/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const course = courses.find(c => c.id === id);

  if (!course) {
    return res.status(404).json({ message: 'Curso no encontrado' });
  }

  res.status(200).json(course);
});
app.post('/courses', (req: Request, res: Response) => {
  const { id, title, description, durationHours, level } = req.body;

  const dataValid =
    typeof id === 'number' &&
    typeof title === 'string' &&
    typeof description === 'string' &&
    typeof durationHours === 'number' &&
    typeof level === 'string';

  if (!dataValid) {
    return res.status(400).json({ message: 'Datos inválidos' });
  }

  const exists = courses.some(c => c.id === id);
  if (exists) {
    return res.status(400).json({ message: 'El id ya existe' });
  }

  const newCourse: Course = { id, title, description, durationHours, level };
  courses.push(newCourse);

  res.status(201).json(newCourse);
});

app.put('/courses/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = courses.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Curso no encontrado' });
  }

  const { title, description, durationHours, level } = req.body;

  const dataValid =
    typeof title === 'string' &&
    typeof description === 'string' &&
    typeof durationHours === 'number' &&
    typeof level === 'string';

  if (!dataValid) {
    return res.status(400).json({ message: 'Datos inválidos' });
  }

  courses[index] = { id, title, description, durationHours, level };

  res.status(200).json(courses[index]);
});
app.delete('/courses/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = courses.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Curso no encontrado' });
  }

  courses.splice(index, 1);

  res.status(200).json({ message: 'Curso eliminado' });
});

app.listen(port, () => {
  console.log(`Servidor corriendo en el puerto http://localhost:${port}`);
});
