const express = require('express')
const path = require('path')
const app = express()
const PORT = 3000

// сервира frontend са истог сервера
app.use(express.static(path.join(__dirname, 'public')))

// API endpoint
app.get('/users', (req, res) => {
    const users = [
        { name: "Pavle", score: 87 },
        { name: "Marko", score: 45 },
        { name: "Ana", score: 92 }
    ]
    res.json(users)
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})
