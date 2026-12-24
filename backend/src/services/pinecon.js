import { Pinecone } from '@pinecone-database/pinecone';
import{
    PineconeEmbeddings
}from '@langchain/pinecone'
import dotenv from 'dotenv'
dotenv.config()


const pc = new Pinecone({
    apiKey:process.env.PINECONE_API_KEY
}); // reads PINECONE_API_KEY

export const embeddings= new PineconeEmbeddings({
    model:"multilingual-es-large"
})

export const pineconeIndex= pc.Index("metos")

export const namespace= "metos"

export const getVecotorStore=()=>{
    Pinecone.fromExistingIndex(embeddings,{pineconeIndex,namespace})
}
