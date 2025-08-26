const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');
dotenv.config();


const sequelize = new Sequelize(
process.env.DB_NAME,
process.env.DB_USER,
process.env.DB_PASS,
{
host: process.env.DB_HOST,
port: process.env.DB_PORT || 5432,
dialect: 'postgres',
logging: false,
}
);


// Models
const ProjectModel = require('./project');
const TaskModel = require('./task');


const Project = ProjectModel(sequelize);
const Task = TaskModel(sequelize);


// Associations (One-to-Many: Project has many Tasks)
Project.hasMany(Task, { as: 'tasks', foreignKey: 'projectId', onDelete: 'CASCADE' });
Task.belongsTo(Project, { as: 'project', foreignKey: 'projectId' });


module.exports = { sequelize, Project, Task };