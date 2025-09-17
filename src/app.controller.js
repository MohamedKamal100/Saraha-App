import connectDB from "./DB/connectionDb.js"
import userRouter from "./modules/users/user.controller.js"


const bootstrap=(app,express)=>{
app.use(express.json())

connectDB()
app.use("/users",userRouter)

app.get('/', (req, res) => res.status(200).json({message:`welcom to my app`}))


app.use("{/*demo}",(req,res,next)=>
{
    return res.status(404).json({message:`Url Notfound ${req.originalurl}`})
})



app.use((err, req, res, next) => {
  return res.status(err["cause"]||500).json({
    message: err.message,
    stack: err.stack,
    error: err,
  });
});

}
//error handelaing 


export default bootstrap