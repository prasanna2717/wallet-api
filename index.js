
require("dotenv").config()
const express = require("express")
const { gethealth } = require("./src/controllers/healthController")

const app = express()
app.use("/api/health",gethealth)
const PORT = process.env.PORT || 5000
app.get("/",(req,res)=>{
    res.send("Wallet Api is Running")
});
app.listen(PORT,()=>{
    console.log(`server started on port ${PORT}`)
})