const express = require("express")

const app = express();

app.use('/hello',(req, res) => {
    res.send({name: "Raj Gupta"})
})

app.use((req, res) => {
    res.send({name: "Raj"})
})

app.listen(3000, () => {
    console.log("Server is running successfully")
})