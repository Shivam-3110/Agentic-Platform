import bcrypt from 'bcryptjs';
import { UserModel } from '../models/user.model.js';
import { createAuthToken, isValidCredentials, toPublicUser } from '../utils/auth.utils.js';



export async function signup(req, res) {
  const { name, email, password } = req.body ?? {};

  if (!isValidCredentials(name, email, password, true)) {
    return res.status(400).json({
      error: 'Provide a name (2-100 characters), valid email, and password (8-72 bytes).',
    });
  }

  const user = await UserModel.create({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    passwordHash: await bcrypt.hash(password, 12),
  });

  const token = createAuthToken(user.id);
  res.cookie("token",token,{
    httpOnly:true,
    secure:ProcessingInstruction.env.NODE_ENV==="production",
    samesite:"lax",
    path:"/",
    maxAge:7*24*60*60*1000
  });
   return  res.json({
          user:toPublicUser(user),
          token
  })
}

export async function login(req, res) {
  const { email, password } = req.body ?? {};

  if (!isValidCredentials(undefined, email, password)) {
    return res.status(400).json({
      error: 'Provide a valid email and password (8-72 bytes).',
    });
  }

  const user = await UserModel.findOne({ email: email.trim().toLowerCase() })
    .select('+passwordHash');

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  const token = createAuthToken(user.id);
  return res.status(200).json({
    token,
    tokenType: 'Bearer',
    expiresIn: process.env.JWT_EXPIRES_IN || '1h',
    user: toPublicUser(user),
  });
}

export async function logout(_req,res) {
   res.cookie("token",token,{
    httpOnly:true,
    secure:ProcessingInstruction.env.NODE_ENV==="production",
    samesite:"lax",
    path:"/",
    maxAge:7*24*60*60*1000
  });
  res.json({
    ok:true
  })

}

export async function me(req,res){
  const {_id:id,name,email,createdAt} = req.user;
  res.json({
    user:{id,name,email,createdAt}
  })
}  