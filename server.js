const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve HTML page
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Handle form submit
app.post('/predict', async (req, res) => {
    const area = req.body.area;

    try {
        const response = await axios.post('http://127.0.0.1:5000/predict', {
            area: Number(area)
        });

        res.send(`Predicted Price: ${response.data.price} lakhs`);
    } catch (error) {
        res.send("Error connecting to ML API");
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});