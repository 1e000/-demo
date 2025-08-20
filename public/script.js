// DOM元素
const keywordInput = document.getElementById('keyword');
const generateBtn = document.getElementById('generateBtn');
const loadingSection = document.getElementById('loadingSection');
const resultSection = document.getElementById('resultSection');
const codeOutput = document.getElementById('codeOutput');
const viewBtn = document.getElementById('viewBtn');
const downloadBtn = document.getElementById('downloadBtn');
const newBtn = document.getElementById('newBtn');
const copyBtn = document.getElementById('copyBtn');

// 全局变量
let currentHtml = '';
let currentKeyword = '';

// 事件监听器
generateBtn.addEventListener('click', generateWebpage);
keywordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        generateWebpage();
    }
});

viewBtn.addEventListener('click', viewWebpage);
downloadBtn.addEventListener('click', downloadHtml);
newBtn.addEventListener('click', resetForm);
copyBtn.addEventListener('click', copyCode);

// 生成网页函数
async function generateWebpage() {
    const keyword = keywordInput.value.trim();
    
    if (!keyword) {
        showNotification('请输入关键词', 'error');
        return;
    }
    
    // 显示加载状态
    setLoadingState(true);
    currentKeyword = keyword;
    
    try {
        const response = await fetch('/api/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ keyword })
        });
        
        const data = await response.json();
        
        if (data.success) {
            currentHtml = data.html;
            displayResult(data.html);
            showNotification('网页生成成功！', 'success');
        } else {
            throw new Error(data.error || '生成失败');
        }
        
    } catch (error) {
        console.error('生成网页时出错:', error);
        showNotification(`生成失败: ${error.message}`, 'error');
    } finally {
        setLoadingState(false);
    }
}

// 设置加载状态
function setLoadingState(isLoading) {
    if (isLoading) {
        loadingSection.style.display = 'block';
        resultSection.style.display = 'none';
        generateBtn.disabled = true;
        generateBtn.innerHTML = '<span class="btn-text">生成中...</span><span class="btn-icon">⏳</span>';
    } else {
        loadingSection.style.display = 'none';
        generateBtn.disabled = false;
        generateBtn.innerHTML = '<span class="btn-text">生成网页</span><span class="btn-icon">✨</span>';
    }
}

// 显示结果
function displayResult(html) {
    // 格式化HTML代码
    const formattedHtml = formatHtml(html);
    codeOutput.textContent = formattedHtml;
    resultSection.style.display = 'block';
    
    // 滚动到结果区域
    resultSection.scrollIntoView({ behavior: 'smooth' });
}

// 格式化HTML代码
function formatHtml(html) {
    // 简单的HTML格式化
    return html
        .replace(/></g, '>\n<')
        .replace(/\n\s*\n/g, '\n')
        .trim();
}

// 查看网页
function viewWebpage() {
    if (!currentHtml) {
        showNotification('没有可查看的内容', 'error');
        return;
    }
    
    // 创建完整的HTML文档
    const fullHtml = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${currentKeyword} - 生成的网页</title>
</head>
<body>
${currentHtml}
</body>
</html>`;
    
    // 创建blob URL并在新窗口打开
    const blob = new Blob([fullHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    // 在新标签页中打开
    const newWindow = window.open(url, '_blank');
    
    // 清理URL对象（延迟清理，确保页面加载完成）
    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);
}

// 下载HTML文件
function downloadHtml() {
    if (!currentHtml) {
        showNotification('没有可下载的内容', 'error');
        return;
    }
    
    const fullHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${currentKeyword} - 生成的网页</title>
</head>
<body>
${currentHtml}
</body>
</html>`;
    
    const blob = new Blob([fullHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentKeyword}-网页.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    URL.revokeObjectURL(url);
    showNotification('文件下载成功！', 'success');
}

// 复制代码
async function copyCode() {
    if (!currentHtml) {
        showNotification('没有可复制的内容', 'error');
        return;
    }
    
    try {
        await navigator.clipboard.writeText(currentHtml);
        showNotification('代码已复制到剪贴板！', 'success');
        
        // 临时改变按钮文本
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '<span class="copy-icon">✅</span>已复制';
        
        setTimeout(() => {
            copyBtn.innerHTML = originalText;
        }, 2000);
        
    } catch (error) {
        console.error('复制失败:', error);
        showNotification('复制失败，请手动复制', 'error');
    }
}

// 重置表单
function resetForm() {
    keywordInput.value = '';
    resultSection.style.display = 'none';
    currentHtml = '';
    currentKeyword = '';
    keywordInput.focus();
}

// 显示通知
function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // 添加样式
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    // 根据类型设置背景色
    switch (type) {
        case 'success':
            notification.style.background = '#28a745';
            break;
        case 'error':
            notification.style.background = '#dc3545';
            break;
        case 'warning':
            notification.style.background = '#ffc107';
            notification.style.color = '#333';
            break;
        default:
            notification.style.background = '#007bff';
    }
    
    document.body.appendChild(notification);
    
    // 显示动画
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // 自动隐藏
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// 输入框字符计数
keywordInput.addEventListener('input', function() {
    const maxLength = 10000;
    const currentLength = this.value.length;
    
    if (currentLength > maxLength * 0.8) {
        this.style.borderColor = '#ffc107';
    } else {
        this.style.borderColor = '#e1e5e9';
    }
});

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', function() {
    // 检查服务器状态
    checkServerHealth();
    
    // 聚焦到输入框
    keywordInput.focus();
});

// 检查服务器健康状态
async function checkServerHealth() {
    try {
        const response = await fetch('/api/health');
        const data = await response.json();
        
        if (data.status === 'ok') {
            console.log('服务器连接正常');
        }
    } catch (error) {
        console.warn('无法连接到服务器:', error);
        showNotification('无法连接到服务器，请检查网络连接', 'warning');
    }
}
