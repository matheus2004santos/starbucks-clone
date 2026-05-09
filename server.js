const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://matheus:12345678@cluster0.nsusxvv.mongodb.net/starbucks?appName=Cluster0")

.then(() => {
    console.log("MongoDB conectado")
})

.catch((err) => {
    console.log(err)
})

app.get("/", (req, res) => {
    res.send("Servidor funcionando")
})

app.listen(3000, () => {
    console.log("Servidor rodando")
})
