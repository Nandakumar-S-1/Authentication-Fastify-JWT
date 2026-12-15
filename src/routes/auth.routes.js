import { UserRepository } from "../repository/user.repository.js";
import { loginSchema } from "../schemas/login.schema.js";
import { signupSchema } from "../schemas/signup.schema.js";
import { AuthService } from "../service/auth.service.js";
import { AuthController } from "./auth.controller.js";

async function AuthRoutes(fastify,options) {
    const users = await fastify.mongo.db.collection('users')
    await users.createIndex(
        { email: 1 },
        { unique: true }
    )
    const userRepository =UserRepository(fastify)
    const authService=AuthService(userRepository)
    const authController =AuthController(authService)

    fastify.post(
        '/signup',signupSchema,authController.signup
    )
    fastify.post(
        '/login',loginSchema,authController.login
    )
    fastify.post(
        '/logout',authController.logout
    )
    fastify.get(
        '/userDetails',
        {
            prehandler:[fastify.authenticate]
        },
        authController.userDetails
    )
}
export default AuthRoutes