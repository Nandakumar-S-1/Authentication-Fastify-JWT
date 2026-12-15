import { hashPassword,comparePassword } from "../utils/password.js";

export function AuthService(userRepository){
    return{
        async signup({name,email,password}){
            const emailTrimmed = email.trim().toLowerCase()
            const userExist = await userRepository.findByEmail(
                emailTrimmed
            )
            if(userExist){
                const err = new Error('User Exist with Given Email')
                err.statusCode=409
                throw err
            }
            const passwordHash = await hashPassword(password)
            const newUser = await userRepository.createUser({
                name:name.trim(),
                email:emailTrimmed,
                passwordHash,
                createdAt:new Date()
            })
            return{
                id:newUser._id,
                name:newUser.name,
                email:newUser.email
            }
        },
        async login({email,password}){
            const emailTrimmed = email.trim().toLowerCase()
            const user = await userRepository.findByEmail(
                emailTrimmed
            )
            if(!user){
                const err = new Error('Invalid Email or Password')
                err.statusCode=401
                throw err
            }
            const isValidPassword = await comparePassword(
                password,user.passwordHash
            )
            if(!isValidPassword){
                const error =  new Error('Invalid Email or Password')
                error.statusCode=401
                throw error
            }
            return{
                id: user._id,
                name: user.name,
                email: user.email
            }
        },
        async getUserById(id){
            return userRepository.findById(id)
        }
    }
}