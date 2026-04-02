import express from 'express';
import Project from '../models/Project.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Ошибка получения проектов' });
  }
});

router.post('/', protect, async (req, res) => {
  try {
    const { title, description, image, technologies, link } = req.body;
    const project = await Project.create({ title, description, image, technologies: technologies || [], link });
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: 'Ошибка создания проекта' });
  }
});

router.put('/:id', protect, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Проект не найден' });
    const updated = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Ошибка обновления проекта' });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Проект не найден' });
    await project.deleteOne();
    res.json({ message: 'Проект удален' });
  } catch (error) {
    res.status(500).json({ message: 'Ошибка удаления проекта' });
  }
});

export default router;