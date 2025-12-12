const express=require('express');
const app =express();
const port =3000;
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/api',(req,res,next)=>{
    console.log(`${req.method} ${req.url}`);
    next();

});
app.get('/api',(req,res)=>{
    res.json({message:"Hello World"});
});
app.listen(port,()=>{
    console.log(`Example app listening on port ${port}`);
});