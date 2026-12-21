import express from "express"
import cors from "cors"
import "dotenv/config"
const app=express()
app.use(cors())

app.get("/ping",(req,res)=>{
    setTimeout(()=>{
     fetch('https://server.vivekss.in/ping')
    .then(data=>data.json())
    },300000)
    res.status(200).end();
})
app.listen(process.env.PORT || 10000 ,process.env.URL,()=>{
    console.log(`server started running`)
})