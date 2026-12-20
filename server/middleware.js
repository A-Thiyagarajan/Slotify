import jwt from 'jsonwebtoken';
export function auth(req,res,next){try{const h=req.headers.authorization||'';if(!h.startsWith('Bearer '))throw Error();req.user=jwt.verify(h.slice(7),process.env.JWT_SECRET);next()}catch{res.status(401).json({message:'Please sign in to continue'})}}
export function admin(req,res,next){if(!['Super Admin','Institution Admin','Department Coordinator'].includes(req.user.role))return res.status(403).json({message:'Administrator access required'});next()}
