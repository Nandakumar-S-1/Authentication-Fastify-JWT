export function UserRepository(fastify){
    const users = fastify.mongo.db.collection('users')
    return{
        async createUser (inputData) {
            const result = await users.insertOne(inputData)
            return {
                ...inputData,
                _id:result.insertedId
            }
        },
        async findByEmail(email){
            return users.findOne({email})
        },
        async findById(id){
            const objId =new fastify.mongo.ObjectId(id)
            return users.findOne(
                {
                    _id:objId
                },
                {
                    projection:{
                        passwordHash:0
                    }
                }
            )
        }
    }
}