import "dotenv/config"; 
import express from "express";
import cors from "cors";
import claimRoutes from "./routes/claim.routes.js";



const app = express();
const port=process.env.PORT || 5000

app.use(cors());
app.use(express.json({ limit: "100mb" }));

app.get('/',(req,res)=>{
   res.send("API working")
})

app.use("/api/claim", claimRoutes);

app.listen(port, () =>
  console.log("Backend running → http://localhost:5000")
);
