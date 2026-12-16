 import Fastify from 'fastify'
import mongoPlugin from './plugins/mongo.js'
import jwtPlugin from './plugins/jwt.js'
import AuthRoutes from './routes/auth.routes.js'
import authPlugin from './plugins/auth.js'

export default function builtApp(){
    const fastify = Fastify({
        logger:true
    })
    fastify.register(mongoPlugin)
    fastify.register(jwtPlugin)
    fastify.register(authPlugin)
    fastify.register(AuthRoutes,{
        prefix:'/api/auth'
    })
    return fastify
}