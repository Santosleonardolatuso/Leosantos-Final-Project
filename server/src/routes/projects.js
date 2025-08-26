const express = require('express');
const { validationResult } = require('express-validator');
const { Project, Task } = require('../models');
const { createProject, updateProject } = require('../validators/projectValidators');
const router = express.Router();


// GET /api/projects
router.get('/', async (req, res, next) => {
try {
const projects = await Project.findAll({ order: [['id', 'DESC']] });
res.json(projects);
} catch (e) { next(e); }
});


// GET /api/projects/:id (include tasks)
router.get('/:id', async (req, res, next) => {
try {
const project = await Project.findByPk(req.params.id, {
include: [{ model: Task, as: 'tasks' }]
});
if (!project) return res.status(404).json({ error: 'Project not found' });
res.json(project);
} catch (e) { next(e); }
});


// POST /api/projects
router.post('/', createProject, async (req, res, next) => {
try {
const errors = validationResult(req);
if (!errors.isEmpty()) return next(errors);
const project = await Project.create(req.body);
res.status(201).json(project);
} catch (e) { next(e); }
});


// PUT /api/projects/:id
router.put('/:id', updateProject, async (req, res, next) => {
try {
const errors = validationResult(req);
if (!errors.isEmpty()) return next(errors);
const project = await Project.findByPk(req.params.id);
if (!project) return res.status(404).json({ error: 'Project not found' });
await project.update(req.body);
res.json(project);
} catch (e) { next(e); }
});


// DELETE /api/projects/:id
router.delete('/:id', async (req, res, next) => {
try {
const project = await Project.findByPk(req.params.id);
if (!project) return res.status(404).json({ error: 'Project not found' });
await project.destroy();
res.status(204).end();
} catch (e) { next(e); }
});


module.exports = router;