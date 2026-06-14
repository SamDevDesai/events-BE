require("dotenv").config();
const express=require("express");//import
const cors=require("cors");//import
const bookingRoutes=require("./routes/bookingRoutes");//import

let app=express();
app.use(cors());

app.use(express.json());
app.use("/",bookingRoutes);

let PORT=process.env.PORT || 9000;
app.listen(PORT,()=>{
    console.log("I am listening");
})