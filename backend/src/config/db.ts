import mongoos from "mongoose"

export const connectDB = async () => {
    try {
        const conn = await mongoos.connect(process.env.MONGODB_URI as string)
        console.log(`MongoDB Connected: ${conn.connection.host}:${conn.connection.port}`)
    } catch (error) {
        console.error('Error connecting to MongoDB:', error.message)
        process.exit(1)
    }
}

export default connectDB