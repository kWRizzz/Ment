import{
    ChatGroq
} from '@langchain/groq'
import dotenv from 'dotenv'

dotenv.config()

const llm = new ChatGroq({
    model:'openai/gpt-oss-120b',
    apiKey:process.env.GROQ_API_KEY
})

const getLlmResponse= async (promt) => {
    const response= await llm.invoke(promt)
    return response.content
}

export default getLlmResponse