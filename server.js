// 1. Das Express-Framework importieren
const express = require('express');

// 2. Eine Express-Anwendung erstellen
const app = express();

// 3. Den Port definieren, auf dem der Server lauschen soll
// Ports sind wie Türen in einem Haus, über die Daten ein- und ausgehen.
const PORT = 3000;

// 4. Den Server starten und ihn auf dem definierten Port lauschen lassen
app.listen(PORT, () => {
    console.log(`Server läuft und lauscht auf Port ${PORT}`);
    console.log(`Du kannst ihn unter http://localhost:${PORT} erreichen`);
});