const {Router}=require('express')
const newRouter=Router();
const getForm=require('../controllers/getForm');

newRouter.get('/',getForm.redirectForm);
newRouter.post('/',getForm.getUsername);

module.exports=newRouter;