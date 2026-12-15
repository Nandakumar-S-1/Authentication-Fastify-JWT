import 'dotenv/config'
import builtApp from './src/app.js'
const start = async () => {
    const fastify = builtApp()
    try {
        await fastify.listen({
            port: Number(process.env.PORT) || 3000,
            host: '0.0.0.0'
        })
    } catch (error) {
        fastify.log.error(error)
        process.exit(1)
    }
}
start()