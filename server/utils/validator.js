import { object, string} from 'yup'

export const registerSchema = object({
    email : string().email("email ไม่ถูกต้อง").required(),
    name : string().min(3,"ชื่อผู้ใช้ต้องมากกว่า 3"),
    password : string().min(6,"password ต้องมากกว่า 6")
});
export const loginSchema = object({
    email : string().email("email ไม่ถูกต้อง").required(),
    // name : string().min(3,"ชื่อผู้ใช้ต้องมากกว่า 3"),
    password : string().min(6,"password ต้องมากกว่า 6")
});

export const validate = (schema) => async (req , res, next)=>{
    try {
        await schema.validate(req.body,{abortEarly : false})
        next();
    } catch (error) {
        console.log(error.errors);
        console.log(req.body);
        const errTxt =  error.errors.join(",")
        console.log(errTxt);
        
        const err = new Error(errTxt);
        next(err)
    }
};