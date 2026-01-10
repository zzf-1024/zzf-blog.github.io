# 个人博客使用说明

## 快速开始

1. 将您的HTML文章文件放入 articles/ 文件夹
2. 运行文章列表生成脚本:
   ```
   node generate-articles.js
   ```
3. 使用本地服务器运行博客:
   ```
   npx live-server
   ```
4. 打开浏览器访问 http://localhost:8080

## 添加新文章

1. 在 articles/ 文件夹中创建新的HTML文件
   - 建议使用有意义的文件名，如: "我的新文章.html"
   - 文件名将自动转换为文章标题
   
2. 重新生成文章列表:
   ```
   node generate-articles.js
   ```

3. 刷新浏览器查看新文章

## 文章文件格式

每个HTML文章文件应包含文章内容，不需要完整的HTML结构。
建议格式:

```html
<h1>文章标题</h1>
<div class="article-meta">
    <span class="date">发布日期: 2023-11-01</span>
</div>

<div class="article-body">
    <!-- 文章内容 -->
    <p>这里是文章内容...</p>
</div>
```

## 注意事项

- 必须使用本地服务器运行，不能直接双击打开HTML文件
- 推荐使用 VS Code 的 Live Server 扩展
- 每次添加新文章后都需要运行 generate-articles.js 更新列表

## 自定义设置

- 修改 css/style.css 更改博客样式
- 修改 js/main.js 添加自定义功能
- 替换 images/avatar.jpg 更改头像
