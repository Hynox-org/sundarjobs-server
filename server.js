const express=require("express");
const app=express();
const cors=require("cors");
const authRoutes=require("./routes/authRoutes");
require("dotenv").config();

app.use(cors());

// app.use(cors({
    // origin: [process.env.FRONTEND_URL],
    // methods: ["GET","POST","PUT","DELETE"],
    // credentials: true
// }));
app.use(express.json());

app.use("/identity/api/auth",authRoutes);

app.listen(process.env.PORT,()=>console.log("✅ API Gateway started"));