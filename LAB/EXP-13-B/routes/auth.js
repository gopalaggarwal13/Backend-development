const router=require('express').Router(), User=require('../models/User'), bcrypt=require('bcryptjs'), jwt=require('jsonwebtoken');
function result(user){return {token:jwt.sign({userId:user.id},process.env.JWT_SECRET,{expiresIn:'24h'}),user:{id:user.id,username:user.username,email:user.email}}}
router.post('/register',async(req,res,next)=>{try{const {username,email,password}=req.body;const user=await User.create({username,email,password});res.status(201).json(result(user))}catch(e){next(e)}});
router.post('/login',async(req,res,next)=>{try{const {email,password}=req.body;if(typeof email!=='string'||typeof password!=='string')return res.status(400).json({message:'Email and password required'});const user=await User.findOne({email:email.trim().toLowerCase()}).select('+password');if(!user||!await bcrypt.compare(password,user.password))return res.status(401).json({message:'Invalid credentials'});res.json(result(user))}catch(e){next(e)}});
module.exports=router;
