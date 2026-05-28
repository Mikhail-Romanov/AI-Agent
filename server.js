import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import OpenAI from 'openai'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

// 🔑 подключение OpenAI
const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
})

// простая память
let memory = {
    goal: 'заработать 1 миллион',
}

app.post('/ask', async (req, res) => {
    const userMessage = req.body.message

    const response = await client.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
            {
                role: 'system',
                content: `
Ты — AI агент внутри минимального интерфейса.
У тебя есть цель пользователя: ${memory.goal}.
Отвечай коротко, как живой ассистент.
`,
            },
            {
                role: 'user',
                content: userMessage,
            },
        ],
    })

    res.json({
        reply: response.choices[0].message.content,
    })
})

app.listen(3000, () => {
    console.log('AI Agent running on http://localhost:3000')
})
