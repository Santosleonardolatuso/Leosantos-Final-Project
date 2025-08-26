module.exports = (err, req, res, next) => {
console.error('Error:', err);
if (err.array) {
// express-validator Result
return res.status(400).json({ errors: err.array() });
}
const status = err.status || 500;
res.status(status).json({
error: err.message || 'Internal Server Error',
details: err.details || undefined,
});
};