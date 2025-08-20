# Claude 网页生成器

一个基于 Claude 4 的智能网页生成器，用户只需输入关键词，AI就能为您生成精美的网页。

## 功能特点

- 🤖 基于 Claude 4 模型
- 🎨 自动生成美观的HTML网页
- 🌐 在新标签页中查看生成的网页
- 📥 一键下载HTML文件
- 📋 复制生成的代码
- 📱 响应式设计，支持移动端
- ⚡ 现代化的用户界面

## 安装和运行

### 1. 安装依赖

```bash
npm install
```

### 2. 配置API密钥

复制 `env.example` 文件为 `.env`：

```bash
cp env.example .env
```

编辑 `.env` 文件，添加您的 Claude API 密钥：

```
CLAUDE_API_KEY=your_actual_api_key_here
```

### 3. 获取 OpenRouter API 密钥

1. 访问 [OpenRouter](https://openrouter.ai/)
2. 注册或登录您的账户
3. 创建新的API密钥
4. 将密钥复制到 `.env` 文件中

### 4. 启动服务器

```bash
# 生产模式
npm start

# 开发模式（自动重启）
npm run dev
```

### 5. 访问应用

打开浏览器访问：http://localhost:3000

## 使用方法

1. 在输入框中输入您想要生成网页的关键词
2. 点击"生成网页"按钮
3. 等待AI生成网页（通常需要几秒钟）
4. 查看生成的HTML代码
5. 点击"查看网页"在新标签页中查看效果
6. 下载或复制生成的代码

## 项目结构

```
├── server.js          # Express服务器
├── package.json       # 项目依赖
├── env.example        # 环境变量示例
├── README.md          # 项目说明
└── public/            # 前端文件
    ├── index.html     # 主页面
    ├── styles.css     # 样式文件
    └── script.js      # JavaScript逻辑
```

## 技术栈

- **后端**: Node.js, Express
- **前端**: HTML5, CSS3, JavaScript (ES6+)
- **AI模型**: Claude 4 (通过OpenRouter)
- **样式**: 现代化CSS，响应式设计

## API接口

### POST /api/generate

生成网页的API接口

**请求体:**
```json
{
  "keyword": "咖啡店"
}
```

**响应:**
```json
{
  "success": true,
  "html": "<!DOCTYPE html>...",
  "keyword": "咖啡店"
}
```

### GET /api/health

健康检查接口

**响应:**
```json
{
  "status": "ok",
  "message": "服务器运行正常"
}
```

## 注意事项

- 请确保您有有效的 OpenRouter API 密钥
- API调用会产生费用，请合理使用
- 生成的网页内容由AI模型决定，可能需要进一步调整
- 建议在开发环境中测试后再部署到生产环境

## 故障排除

### 常见问题

1. **API密钥错误**
   - 检查 `.env` 文件中的 `CLAUDE_API_KEY` 是否正确
   - 确保OpenRouter API密钥有效且有足够的配额

2. **服务器无法启动**
   - 检查端口是否被占用
   - 确保所有依赖已正确安装

3. **生成失败**
   - 检查网络连接
   - 查看浏览器控制台的错误信息
   - 确认API密钥权限

## 许可证

MIT License

## 贡献

欢迎提交Issue和Pull Request来改进这个项目！
