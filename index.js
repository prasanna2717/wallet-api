
require("dotenv").config()
const express = require("express")
const { gethealth } = require("./src/controllers/healthController")
const errorHandler = require("./src/middlewares/errorHandler");
const authRoutes = require("./src/routes/authRoutes");
const walletRoutes = require("./src/routes/walletRoutes");

const app = express()
const logger = require("./src/middlewares/logger");
const connectDB = require("./src/config/db");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:3000" }));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: { message: "Too many attempts, try again after 15 minutes" }
});
app.use(logger);
app.use(express.json())
app.use("/api/health",gethealth)
app.use("/api/auth",authLimiter, authRoutes);
app.use("/api/wallet", walletRoutes);
app.use("/api/admin", require("./src/routes/adminRoutes"));
const PORT = process.env.PORT || 5000
app.get("/",(req,res)=>{
    res.send("Wallet Api is Running")
});
app.post("/api/test",(req,res)=>{
    console.log(req.body)
    res.json({"received":req.body})
})
app.get("/api/error-test",(req,res,next)=>{
    const err = new Error("Something broke!");
  err.statusCode = 400;
  next(err);
})

app.use((req,res)=>{
    res.status(404).json({message:`Route ${req.originalUrl} not found`})
})
app.use(errorHandler);
connectDB()
    .then(()=>{

        app.listen(PORT,()=>{
            console.log(`server started on port ${PORT}`)
        })
    })
    
//prasannakumarr022002_db_user
//Ls9P8ZlID3YkJDCU