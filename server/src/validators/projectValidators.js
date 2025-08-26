const { body, param } = require('express-validator');


exports.createProject = [
body('name').trim().isLength({ min: 3, max: 120 }).withMessage('Name 3-120 chars required'),
body('description').optional().isLength({ max: 2000 }).withMessage('Max 2000 chars'),
];


exports.updateProject = [
param('id').isInt().withMessage('Valid project id required'),
body('name').optional().trim().isLength({ min: 3, max: 120 }).withMessage('Name 3-120 chars'),
body('description').optional().isLength({ max: 2000 }).withMessage('Max 2000 chars'),
];