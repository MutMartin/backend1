const express = require('express');
const app = express();
const PORT = 8080;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});


app.get('/', (req, res) => {
    res.send('Hello, World!');
});

app.post('/data', (req, res) => {
    res.send('Data received via POST request');
});

app.put('/data', (req, res) => {
    res.send('Data updated via PUT request');
});

app.delete('/data', (req, res) => {
    res.send('Data deleted via DELETE request');
});
//sarasa
