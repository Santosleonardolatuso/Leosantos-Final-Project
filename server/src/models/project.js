const { DataTypes } = require('sequelize');


module.exports = (sequelize) => {
const Project = sequelize.define('Project', {
id: {
type: DataTypes.INTEGER,
primaryKey: true,
autoIncrement: true,
},
name: {
type: DataTypes.STRING(120),
allowNull: false,
unique: true,
validate: {
notEmpty: { msg: 'Project name is required' },
len: { args: [3, 120], msg: 'Project name must be 3-120 chars' },
},
},
slug: {
type: DataTypes.STRING(140),
allowNull: false,
unique: true,
validate: {
notEmpty: { msg: 'Slug is required' }
}
},
description: {
type: DataTypes.TEXT,
allowNull: true,
validate: {
len: { args: [0, 2000], msg: 'Description max 2000 chars' },
},
}
}, {
tableName: 'projects',
underscored: true,
hooks: {
beforeValidate: (project) => {
if (project.name && !project.slug) {
project.slug = project.name
.toLowerCase()
.trim()
.replace(/[^a-z0-9]+/g, '-')
.replace(/(^-|-$)+/g, '');
}
if (project.description) {
project.description = project.description.trim();
}
}
}
});


return Project;
};