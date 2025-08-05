const { OpenAI } = require('openai');
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

module.exports = async function (context, req) {
  const { country, region } = req.body;
  const prompt = `Weather report for ${country}${region ? ', ' + region : ''}`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: 'You are a weather assistant.' },
        { role: 'user', content: prompt },
      ],
    });

    const message = response.choices[0].message.content;
    context.res = {
      status: 200,
      body: {
        summary: message.split('\n')[0],
        temperature: 'Dynamic',
        forecast: message,
      },
    };
  } catch (error) {
    context.res = {
      status: 500,
      body: { error: 'LangGraph agent failed' },
    };
  }
};