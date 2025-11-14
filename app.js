const app = require('express')();
const path = require('path');
const PORT = process.env.PORT || 3000;
app.use(require('express').static(path.join(__dirname, 'views')));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});