const db=require('../db/queries');

const redirectForm=(req,res)=>{
    res.render('index');
}

const getUsername=async(req,res)=>{
    const {username}=req.body;
    await db.insertUsername(username);
    res.redirect('/');
}

module.exports={redirectForm,getUsername};