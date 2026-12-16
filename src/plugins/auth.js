import fastifyPlugin from "fastify-plugin";

async function authPlugin(fastify,options) {
    fastify.decorate('authenticate',async function (request,reply) {
        //authenticate function verifies the access token through a preHandler hook before allowing access to protected routes .
        //setup inside the auth routes for user details page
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