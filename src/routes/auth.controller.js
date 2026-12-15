export function AuthController(authService){
    return{
        signup:async(request,reply)=>{
            const user = await authService.signup(request.body)
            return reply.code(201).send({
                success:true,
                message:'Account Created Succesfully',
                user
            })
        },
        login: async (request, reply) => {
            const user = await authService.login(request.body)
            const accessToken = await reply.accessJwtSign(
                {
                    sub: user.id.toString(),
                    tokenUse:'access'
                },
                {
                    expiresIn: '15m'
                }
            )
            const refreshToken = await reply.refreshJwtSign(
                {
                    sub:user.id.toString(),
                    tokenUse:'refresh'
                },{
                    expiresIn:'7d'
                }
            )
            const cookieOptions = {
                httpOnly:true,
                sameSite:'lax'
            }
            reply.setCookie('accessToken', accessToken, {
                ...cookieOptions,
                path: '/',
                maxAge: 15 * 60
            })
            reply.setCookie('refreshToken',refreshToken,{
                ...cookieOptions,
                path: "/api/auth",
                maxAge: 7 * 24 * 60 * 60
            })
            return reply.code(200).send({
                success: true,
                message: 'Login successful',
                user
            })
        },
        userDetails:async (request,reply)=> {
            const user = await authService.getUserById(
                request.user.sub
            )
            if(!user){
                return reply.code(401).send({
                    success:false,
                    message:'User no longer exist'
                })
            }
            return reply.code(200).send({
                success:true,
                user
            })
        }
        ,
        logout: async (request, reply) => {
            reply.clearCookie('accessToken', {
                path: '/'
            })
            return reply.code(200).send({
                success: true,
                message: 'Logged out successfully'
            })
        }
    }
}