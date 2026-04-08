const express = require('express');
const app = express();
const PORT = process.env.PORT || 8000;

// Data from your CSV
const data = {
    A1: 41, A2: 18, A3: 21, A4: 63, A5: 2,
    A6: 53, A7: 5, A8: 57, A9: 60, A10: 93,
    A11: 28, A12: 3, A13: 90, A14: 39, A15: 80,
    A16: 88, A17: 49, A18: 60, A19: 26, A20: 28
};

// Processing Table 2 Logic
const alpha = data.A5 + data.A20;  // 2 + 28
const beta = data.A15 / data.A7;    // 80 / 5
const charlie = data.A13 * data.A12; // 90 * 3

app.get('/', (req, res) => {
    res.send(`
        <style>
            table { border-collapse: collapse; width: 300px; margin-bottom: 20px; font-family: sans-serif; }
            th, td { border: 1px solid #000; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; }
        </style>

        <h2>Table 1</h2>
        <table>
            <tr><th>Index #</th><th>Value</th></tr>
            ${Object.entries(data).map(([key, val]) => `<tr><td>${key}</td><td>${val}</td></tr>`).join('')}
        </table>

        <h2>Table 2</h2>
        <table>
            <tr><th>Category</th><th>Value</th></tr>
            <tr><td>Alpha</td><td>${alpha}</td></tr>
            <tr><td>Beta</td><td>${beta}</td></tr>
            <tr><td>Charlie</td><td>${charlie}</td></tr>
        </table>
    `);
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});