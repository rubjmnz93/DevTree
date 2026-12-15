import 'dotenv/config'
import server from './server'
import { connectDB } from './config/db'
import colors from 'colors'

const PORT = process.env.PORT || 3000

const startServer = async () => {
    await connectDB()
    server.listen(PORT, () => {
        console.log(colors.green(`Server is running on port ${PORT}`))
    })
}

void startServer()