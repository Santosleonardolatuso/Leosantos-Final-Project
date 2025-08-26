const express = require('express');
const { validationResult } = require('express-validator');
const { Task, Project } = require('../models');
const { createTask, updateTask } = require('../validators/taskValidators');
const router = express.Router();


// POST /api/tasks/project/:projectId
router.post('/project/:projectId', createTask, async (req, res, next) => {
try {
const errors = validationResult(req);
if (!errors.isEmpty()) return next(errors);
const project = await Project.findByPk(req.params.projectId);
if (!project) return res.status(404).json({ error: 'Project not found' });
const task = await Task.create({ ...req.body, projectId: project.id });
res.status(201).json(task);
} catch (e) { next(e); }
});


// PUT /api/tasks/:id
router.put('/:id', updateTask, async (req, res, next) => {
try {
const errors = validationResult(req);
if (!errors.isEmpty()) return next(errors);
const task = await Task.findByPk(req.params.id);
if (!task) return res.status(404).json({ error: 'Task not found' });
await task.update(req.body);
res.json(task);
} catch (e) { next(e); }
});


// DELETE /api/tasks/:id
router.delete('/:id', async (req, res, next) => {
try {
const task = await Task.findByPk(req.params.id);
if (!task) return res.status(404).json({ error: 'Task not found' });
await task.destroy();
res.status(204).end();
} catch (e) { next(e); }
});


module.exports = router;