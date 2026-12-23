// import {
//     ChatGroq
// } from "@langchain/groq";
import dotenv from 'dotenv'
import getLlmResponse from './src/services/llm.js'
// import { stdin, stdout } from "process";
// import { Readline, createInterface } from "readline/promises";

// const readline = createInterface({
//     input: stdin,
//     output: stdout
// })

dotenv.config()
const promt ="what is ai in 10 words"

let response= await getLlmResponse(promt)

console.log(response);

// const llm = new ChatGroq({
//     model: "openai/gpt-oss-120b",
//     apiKey: process.env.GROQ_API_KEY
// })



// while (true) {
//     let inp = await readline.question("Enter msg ")
    
//     if (inp.toLowerCase() === "exit") {
//         break;
//     }
//     const res = await llm.stream([
//         {
//             role:"user",
//             content:inp
//         }
//     ])
    
//     for await( const chunk of res){
//         process.stdout.write(chunk.content)
//     }

//     process.stdout.write("\n")
// }

