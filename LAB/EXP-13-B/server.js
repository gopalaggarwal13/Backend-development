require('dotenv').config();
const express=require('express'),mongoose=require('mongoose'),path=require('path');
const app=express();app.use(express.json());app.use(express.static(path.join(__dirname,'public')));app.use('/api/auth',require('./routes/auth'));app.use('/api/todos',require('./routes/todos'));
app.use((err,req,res,next)=>{const status=err.code===11000?409:['ValidationError','CastError'].includes(err.name)?400:500;res.status(status).json({message:status===409?'Username or email already exists':status===500?'Server error':err.message})});
if(!process.env.JWT_SECRET)throw Error('Create .env from .env.example and set JWT_SECRET');
mongoose.connect(process.env.MONGODB_URI||'mongodb://127.0.0.1:27017/todoapp').then(()=>app.listen(process.env.PORT||3000,()=>console.log('MongoDB connected; server running on port '+(process.env.PORT||3000)))).catch(e=>{console.error(e.message);process.exit(1)});
