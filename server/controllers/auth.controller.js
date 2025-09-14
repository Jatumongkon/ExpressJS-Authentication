import prisma from "../config/prisma.js";
import createError from "../utils/createError.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
// import dotenv from'dotenv';
// import { emitWarning } from require('node:process');

// dotenv.config()
// const Key = process.env['SECRET_KEY'];

export const register = async (req, res, next) => {
  try {
    // todo
    /*
    1. check body
    2. check email in db
    3. encrypt password -> bcrypt.js
    4. Insert DB
    5. respone
    */

    //  if(true){
    //   createError(500,"Email already exist!!")
    //  }

    //  1. check body
    const { email, name, password } = req.body;

    // 2.
    const user = await prisma.user.findFirst({
      where: {
        email: email,
      },
    });
    if(user){
      createError(400,"Email already exist !!");
    }
    

    // 3.encrypt password -> bcrypt.js
    const hashPassword = bcrypt.hashSync(password,10)
    // 4. Insert DB
    const result = await prisma.user.create({
      data:{
        email:email,
        name:name,
        password:hashPassword
      }
    })

    res.json({
      message: "Register success!!! ",
    });
  } catch (error) {
    next(error);
  }
};

export const login =async (req, res ,next) => {
  try {
    /* 
    1. Validate
    2. Check Email
    3. Check password
    4. Generate Token
    5. Response
    */
    
    
    const { email, password } = req.body;
    // console.log(email, password);
    const user = await prisma.user.findFirst({
      where:{
        email:email,
      }
    })

    if(user == null){
      createError(400,"Email or Password is Invalid !!");
    }
    // 3. Check password
    const checkPassword = bcrypt.compareSync(password,user.password)
    // console.log(checkPassword);
    if(!checkPassword){
      createError(400,"Email or Password is Invalid !!");
    }
    //4. Generate Token
    const payload = {
      id:user.id,
      name: user.name,
      role: user.role
    };
    const token = jwt.sign(payload,process.env.SECRET_KEY,{expiresIn:'1d'})
    // console.log(process.env.SECRET_KEY);
    

    res.json({
    message: "login Success!!!",
    payload:payload,
    token:token
  });
  } catch (error) {
    console.log(error);
    
    next(error)
  }

};
// export default register
