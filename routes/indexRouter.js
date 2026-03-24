const {Router}=require('express');
const indexRouter=Router();
const getIndex=require('../controllers/getIndex');

indexRouter.get('/',getIndex.showUsernames);

module.exports=indexRouter;
