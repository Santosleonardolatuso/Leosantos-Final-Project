const { DataTypes } = require('sequelize');


module.exports = (sequelize) => {
const Task = sequelize.define('Task', {
id: {
type: DataTypes.INTEGER,
primaryKey: true,
autoIncrement: true,
},
title: {
type: DataTypes.STRING(160),
allowNull: false,
validate: {
notEmpty: { msg: 'Task title is required' },
len: { args: [3, 160], msg: 'Task title must be 3-160 chars' },
},
},
status: {
type: DataTypes.ENUM('todo', 'in_progress', 'done'),
defaultValue: 'todo',
allowNull: false,
validate: {
isIn: {
args: [['todo', 'in_progress', 'done']],
msg: 'Status must be todo, in_progress, or done'
}
}
},
due_date: {
type: DataTypes.DATE,
allowNull: true,
},
projectId: {
type: DataTypes.INTEGER,
allowNull: false,
field: 'project_id',
references: { model: 'projects', key: 'id' }
}
}, {
tableName: 'tasks',
underscored: true,
hooks: {
beforeValidate: (task) => {
if (task.title) task.title = task.title.trim();
}
}
});


return Task;
};