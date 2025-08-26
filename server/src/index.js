const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
dotenv.config();


const { sequelize } = require('./models');
const projectRoutes = require('./routes/projects');
const taskRoutes = require('./routes/tasks');
const errorHandler = require('./middlewares/errorHandler');


const app = express();
const PORT = process.env.PORT || 4000;


app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || '*' }));
app.use(express.json());
app.use(morgan('dev'));


app.get('/', (req, res) => {
res.json({ message: 'TaskMaster API is running' });
});


app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);


// Not found
app.use((req, res, next) => {
res.status(404).json({ error: 'Not Found' });
});


// Error handler
app.use(errorHandler);


async function start() {
try {
await sequelize.authenticate();
await sequelize.sync(); // dev only; use migrations for production
console.log('DB connected & synced');
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
} catch (err) {
console.error(err);
process.exit(1);
}
}
start();