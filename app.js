const express=require('express');
const app=express();
const path=require('node:path');
const newRouter=require('./routes/newRouter')
const indexRouter=require('./routes/indexRouter');

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.use('/',indexRouter);
app.use('/new',newRouter)

const PORT=3000;
app.listen(PORT,(err)=>{
    if(err){
        throw err
    }
    console.log(`Express app listening on port ${PORT}!`);
})