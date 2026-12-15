import fastifyPlugin from "fastify-plugin";
import fastifyJwt from "@fastify/jwt";
import fastifyCookie from "@fastify/cookie";
import 'dotenv/config'

async function jwtPlugin(fastify,options) {
    await fastify.register(fastifyCookie)
    await fastify.register(fastifyJwt,{
        namespace:'access',
        secret:process.env.ACCESS_TOKEN_SECRET,
        cookie:{
            cookieName:'accessToken',
            signed:false
        }
    })
    await fastify.register(fastifyJwt,{
        namespace:'refresh',
        secret:process.env.REFRESH_TOKEN_SECRET,
        cookie:{
            cookieName:'refreshToken',
            signed:false
        }
    })
}
export default fastifyPlugin(jwtPlugin)