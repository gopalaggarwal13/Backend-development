const jwt=require('jsonwebtoken');
module.exports=(req,res,next)=>{try{const token=req.headers.authorization?.match(/^Bearer (.+)$/)?.[1];req.userId=jwt.verify(token,process.env.JWT_SECRET).userId;next()}catch{res.status(401).json({message:'Invalid or missing token'})}};
