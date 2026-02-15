import exp from 'express'
import { connect } from 'mongoose'
import { config } from 'dotenv'
import { userRoute } from './APIs/userAPI.js'
import { authorRoute } from './APIs/AuthorAPI.js'
import { adminRoute } from './APIs/AdminAPI.js'
import cookieParser from 'cookie-parser'
import { commonRouter } from './APIs/CommonAPI.js'
config()  //process.env

const app=exp()  //exp() function 
//add body parser middleware
app.use(exp.json())

app.use(cookieParser())

app.use('/user-api',userRoute)
app.use('/author-api',authorRoute)
app.use('/admin-api',adminRoute)
app.use('/common-api',commonRouter)

//connect to DB
const connectDB=async()=>{
    try{
        await connect(process.env.DB_URL)
        console.log("DB connection success")
        //start http server
        app.listen(process.env.PORT,()=>console.log("Server started"))
    }catch(err){
        console.log("Error in DB connection",err)
    }
    
}

connectDB()

// commonRouter.get('/logout',(req,res)=>{
//   res.clearCookie("token",{
//     httpOnly:true,
//     secure:false,
//     samesite:'Lax'
//   });
//   res.status(200).json({message:"logout success"});
// });




//dealing with invalid path
app.use((req,res,next)=>{
    //res.json({message:req.url + " is Invalid path"})
    res.json({message:`${req.url}  is Invalid path`})

});


//error handling middleware
app.use((err,req,res,next)=>{
    console.log("err:",err)
    res.json({message:"error",reason:err.message})
})


let a=10,b=20,c=30;
console.log("a is ",a,"b is ",b,"c is ",c)
//template literal
console.log(`a is ${a} b is ${b} c is ${c}`)

 