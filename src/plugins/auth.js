import fastifyPlugin from "fastify-plugin";

async function authPlugin(fastify,options) {
    fastify.decorate('authenticate',async function (request,reply) {
        try {
            await request.accessJwtVerify()
        } catch (error) {
            return reply.code(401).send({
                success:false,
                message:'Unauthorized. Please Login First'
            })
        }        
    })
}
export default fastifyPlugin(authPlugin)