// generate-articles.js
// 这是一个Node.js脚本，用于自动扫描articles文件夹并生成articles.json文件
// 使用方法：在项目根目录运行 node generate-articles.js

const fs = require('fs');
const path = require('path');

// 读取articles文件夹中的所有HTML文件
const articlesDir = path.join(__dirname, 'articles');

// 检查articles文件夹是否存在
if (!fs.existsSync(articlesDir)) {
    console.error('错误: articles 文件夹不存在!');
    console.log('正在创建 articles 文件夹...');
    fs.mkdirSync(articlesDir, { recursive: true });
}

// 读取articles文件夹中的所有文件
const files = fs.readdirSync(articlesDir).filter(file => {
    // 只处理HTML文件，忽略articles.json本身
    return file.endsWith('.html') && file !== 'articles.json';
});

if (files.length === 0) {
    console.log('提示: articles 文件夹中没有HTML文件');
    console.log('请将您的HTML文章文件放入 articles/ 文件夹中');
    
    // 创建示例文章文件
    const exampleContent = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body>
    <h1>欢迎来到我的博客</h1>
    <div class="article-meta">
        <span class="date">发布日期: 2023-11-01</span>
    </div>
    
    <div class="article-body">
        <h2>这是我的第一篇文章</h2>
        
        <p>欢迎来到我的个人博客！这里是我分享技术思考和经验的地方。</p>
        
        <p>我会在这里分享关于前端开发、编程技巧以及其他技术相关的内容。</p>
        
        <h3>示例代码</h3>
        
        <pre><code>function helloWorld() {
    console.log("Hello, World!");
}</code></pre>
        
        <h3>下一步</h3>
        
        <p>您可以：</p>
        
        <ul>
            <li>将您的HTML文章文件放入 articles/ 文件夹</li>
            <li>重新运行 node generate-articles.js 生成文章列表</li>
            <li>通过浏览器访问您的博客</li>
        </ul>
        
        <p>感谢阅读！</p>
    </div>
</body>
</html>`;
    
    const exampleFile = path.join(articlesDir, '欢迎来到我的博客.html');
    fs.writeFileSync(exampleFile, exampleContent);
    console.log('已创建示例文章: articles/欢迎来到我的博客.html');
    
    // 重新读取文件
    files.push('欢迎来到我的博客.html');
}

console.log(`找到 ${files.length} 个HTML文件:`);
files.forEach(file => console.log(`  - ${file}`));

// 提取文章信息
const articles = files.map((filename, index) => {
    // 从文件名提取标题
    const nameWithoutExt = filename.replace(/\.html$/i, '');
    
    // 将下划线或连字符替换为空格
    let title = nameWithoutExt.replace(/[_-]/g, ' ');
    
    // 首字母大写
    title = title.replace(/\b\w/g, char => char.toUpperCase());
    
    // 获取文件修改时间作为日期
    const filePath = path.join(articlesDir, filename);
    const stats = fs.statSync(filePath);
    
    // 格式化为 YYYY-MM-DD
    const date = stats.mtime.toISOString().split('T')[0];
    
    // 尝试从文件内容中提取第一段作为摘要
    let excerpt = '';
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        // 简单提取第一个段落
        const match = content.match(/<p[^>]*>([^<]+)<\/p>/i);
        if (match && match[1]) {
            excerpt = match[1].substring(0, 150) + '...';
        }
    } catch (error) {
        console.warn(`无法读取文件内容提取摘要: ${filename}`);
    }
    
    // 如果没有提取到摘要，使用默认摘要
    if (!excerpt) {
        excerpt = `这是一篇关于${title}的文章，点击阅读全文了解更多。`;
    }
    
    return {
        id: index + 1,
        filename: filename,
        title: title,
        date: date,
        excerpt: excerpt
    };
});

// 按日期排序，最新的在前
articles.sort((a, b) => new Date(b.date) - new Date(a.date));

// 重新分配ID（按排序后的顺序）
articles.forEach((article, index) => {
    article.id = index + 1;
});

// 创建articles.json文件
const indexData = {
    generated: new Date().toISOString(),
    articleCount: articles.length,
    articles: articles
};

// 写入文件
const outputPath = path.join(articlesDir, 'articles.json');
fs.writeFileSync(
    outputPath,
    JSON.stringify(indexData, null, 2)
);

console.log(`\n已生成文章列表: articles/articles.json`);
console.log(`共 ${articles.length} 篇文章`);
console.log('\n文章列表:');
articles.forEach(article => {
    console.log(`  ${article.id}. ${article.title} (${article.date})`);
});

console.log('\n如何使用:');
console.log('1. 将您的HTML文章文件放入 articles/ 文件夹');
console.log('2. 运行 node generate-articles.js 更新文章列表');
console.log('3. 使用本地服务器运行博客（如: npx live-server）');
console.log('4. 访问 http://localhost:8080 查看您的博客');

// 创建使用说明文件
const readmeContent = `# 个人博客使用说明

## 快速开始

1. 将您的HTML文章文件放入 articles/ 文件夹
2. 运行文章列表生成脚本:
   \`\`\`
   node generate-articles.js
   \`\`\`
3. 使用本地服务器运行博客:
   \`\`\`
   npx live-server
   \`\`\`
4. 打开浏览器访问 http://localhost:8080

## 添加新文章

1. 在 articles/ 文件夹中创建新的HTML文件
   - 建议使用有意义的文件名，如: "我的新文章.html"
   - 文件名将自动转换为文章标题
   
2. 重新生成文章列表:
   \`\`\`
   node generate-articles.js
   \`\`\`

3. 刷新浏览器查看新文章

## 文章文件格式

每个HTML文章文件应包含文章内容，不需要完整的HTML结构。
建议格式:

\`\`\`html
<h1>文章标题</h1>
<div class="article-meta">
    <span class="date">发布日期: 2023-11-01</span>
</div>

<div class="article-body">
    <!-- 文章内容 -->
    <p>这里是文章内容...</p>
</div>
\`\`\`

## 注意事项

- 必须使用本地服务器运行，不能直接双击打开HTML文件
- 推荐使用 VS Code 的 Live Server 扩展
- 每次添加新文章后都需要运行 generate-articles.js 更新列表

## 自定义设置

- 修改 css/style.css 更改博客样式
- 修改 js/main.js 添加自定义功能
- 替换 images/avatar.jpg 更改头像
`;

const readmePath = path.join(__dirname, 'README.txt');
fs.writeFileSync(readmePath, readmeContent);
console.log(`\n已创建使用说明: README.txt`);