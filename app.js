const express = require("express")
const mongoose = require("mongoose")
const employeRoutes = require("./routes/employeRoutes")
const ledgerRoute = require("./routes/ledgerRoute")

require("dotenv/config")

const app = express()

app.use(express.json())

app.get("/",(req,res)=>{
    res.send("Home")
})

app.use("/api/employe",employeRoutes)
app.use("/api/ledger",ledgerRoute)


app.listen(process.env.PORT || 5000,()=>{
    console.log("listening on port");
})

async function dB() {
    try {
        const res = await mongoose.connect(process.env.DB)
        console.log(res.default.STATES.connected);
    } catch (error) {
        console.log(error.message);
    }
}
dB()

