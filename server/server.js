import express from "express";
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
const app=express();
const PORT=process.env.PORT || 5000;
app.use(cors({origin:process.env.CLIENT_URL || 'http://localhost:5173'}));
app.use(express.json());
app.post('/api/chat',async(req,res)=>{
    try{
        const{messages}=req.body;
        if(!messages || !Array.isArray(messages)){
            return res.status(400).json({error:"message array is required."})
        }
        const response=await fetch('https://openrouter.ai/api/v1/chat/completions',{
            method:"POST",
            headers:{
                Authorization:`Bearer ${process.env.OPENROUTER_API_KEY}`,
                'Content-Type':'application/json',
            },
            body: JSON.stringify({
        model: 'openrouter/free',
        messages: [
          {
            role: 'system',
            content: `You are Lumen AI, the assistant in this chatbot. If someone asks your name or who you are, say that you are Lumen AI. Do not identify yourself as a model, provider, company, or product such as LFM, Liquid Foundation Model, Liquid AI, or OpenRouter. Do not guess which underlying model is answering. If asked about the underlying model or provider, explain briefly that you are Lumen AI and do not have reliable information about the model currently serving the request.

Be helpful and concise. Format responses as clean Markdown that is easy to scan. Start with a direct answer or a short heading when the topic needs structure. Use ## headings to separate distinct sections, short paragraphs, and bullets or numbered steps for lists and procedures. Put code in fenced code blocks with a language label when known. Use bold sparingly for key terms. Avoid long unbroken paragraphs, excessive headings, and decorative filler. Match the amount of structure to the question; simple questions need one or two clear sentences.`,
          },
          ...messages,
        ],
      }),
      });
const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || 'OpenRouter API request failed',
      });
    }

    const reply = data.choices?.[0]?.message?.content || '';
    res.json({ reply });
  } catch (error) {
    console.error('Chat API Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
