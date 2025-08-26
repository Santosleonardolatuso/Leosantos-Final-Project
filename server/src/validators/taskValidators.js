const { body, param } = require('express-validator');


exports.createTask = [
param('projectId').isInt().withMessage('Valid project id required'),
body('title').trim().isLength({ min: 3, max: 160 }).withMessage('Title 3-160 chars required'),
body('status').optional().isIn(['todo', 'in_progress', 'done']).withMessage('Invalid status'),
body('due_date').optional().isISO8601().toDate().withMessage('Invalid date'),
];


exports.updateTask = [
param('id').isInt().withMessage('Valid task id required'),
body('title').optional().trim().isLength({ min: 3, max: 160 }).withMessage('Title 3-160 chars'),
body('status').optional().isIn(['todo', 'in_progress', 'done']).withMessage('Invalid status'),
body('due_date').optional().isISO8601().toDate().withMessage('Invalid date'),
];