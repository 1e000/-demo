const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// OpenRouter API配置
const OPENROUTER_API_KEY = process.env.CLAUDE_API_KEY;
const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

// 生成网页的路由
app.post('/api/generate', async (req, res) => {
  try {
    const { keyword } = req.body;
    
    if (!keyword) {
      return res.status(400).json({ error: '请提供关键词' });
    }

    if (!OPENROUTER_API_KEY) {
      return res.status(500).json({ error: 'OpenRouter API密钥未配置' });
    }

    const prompt = `请根据关键词"${keyword}"生成一个完整的HTML网页。要求：
返回完整的HTML代码，包括CSS样式

请只返回HTML代码，不要包含其他说明文字。`;

    const response = await axios.post(OPENROUTER_API_URL, {
      model: 'anthropic/claude-sonnet-4',
      max_tokens: 40000,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: prompt
            }
          ]
        }
      ],
      temperature: 0.7
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'Claude Web Generator'
      }
    });

    const generatedHtml = response.data.choices[0].message.content;
    
    res.json({ 
      success: true, 
      html: generatedHtml,
      keyword: keyword 
    });

  } catch (error) {
    console.error('生成网页时出错:', error);
    res.status(500).json({ 
      error: '生成网页失败', 
      details: error.message 
    });
  }
});

// 健康检查路由
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: '服务器运行正常' });
});

app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
  console.log('请确保已设置CLAUDE_API_KEY环境变量（OpenRouter API密钥）');
});
