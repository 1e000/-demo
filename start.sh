#!/bin/bash

echo "🚀 Claude 网页生成器启动脚本"
echo "================================"

# 检查.env文件是否存在
if [ ! -f ".env" ]; then
    echo "⚠️  警告: 未找到 .env 文件"
    echo "📝 正在创建 .env 文件..."
    cp env.example .env
    echo "✅ .env 文件已创建"
    echo ""
    echo "🔑 请编辑 .env 文件并添加您的 OpenRouter API 密钥:"
    echo "   CLAUDE_API_KEY=your_actual_api_key_here"
    echo ""
    echo "📖 获取API密钥: https://openrouter.ai/"
    echo ""
    read -p "按回车键继续启动服务器..."
fi

# 检查依赖是否安装
if [ ! -d "node_modules" ]; then
    echo "📦 正在安装依赖..."
    npm install
fi

echo "🌐 启动服务器..."
echo "📍 访问地址: http://localhost:3000"
echo "🛑 按 Ctrl+C 停止服务器"
echo ""

npm start
