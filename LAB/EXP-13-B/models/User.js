const mongoose=require('mongoose');
const bcrypt=require('bcryptjs');
const schema=new mongoose.Schema({username:{type:String,required:true,unique:true,trim:true,minlength:3},email:{type:String,required:true,unique:true,lowercase:true,trim:true,match:/^\S+@\S+\.\S+$/},password:{type:String,required:true,minlength:6,select:false}},{timestamps:true});
schema.pre('save',async function(){if(this.isModified('password')) this.password=await bcrypt.hash(this.password,10)});
module.exports=mongoose.model('User',schema);
