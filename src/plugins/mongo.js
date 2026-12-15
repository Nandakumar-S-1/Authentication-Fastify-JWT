import fastifyMongodb from "@fastify/mongodb";
//When registered, it establishes a MongoDB connection and 
//decorates the Fastify instance with MongoDB-related properties.

import fastifyPlugin from "fastify-plugin"; 
import 'dotenv/config'

async function mongoPlugin(fastify,options) {
    await fastify.register(fastifyMongodb,{
        url:process.env.MONGO_URI,
        forceClose:true
    })
}

export default fastifyPlugin(mongoPlugin) 
//normal Fastify plugins create an encapsulated scope
//so for the MongoDB connection to be accessible to other application modules, 
//so we use fastify-plugin to expose the decoration to the surrounding scope.