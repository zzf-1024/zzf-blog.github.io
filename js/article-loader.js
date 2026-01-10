// 文章加载器 - 从articles文件夹加载HTML文章
const ArticleLoader = {
    // 文章数据
    articles: [],
    
    // 初始化文章数据 - 从articles.json加载
    initArticles: async function() {
        try {
            // 尝试从articles文件夹加载文章索引文件
            const response = await fetch('articles/articles.json');
            if (!response.ok) {
                throw new Error('articles/articles.json 文件不存在');
            }
            
            const data = await response.json();
            this.articles = data.articles || [];
            
            console.log(`成功加载 ${this.articles.length} 篇文章`);
            
        } catch (error) {
            console.error('加载文章索引失败:', error);
            
            // 如果加载失败，显示错误信息
            this.articles = [];
            
            // 如果是在文章列表页，可以直接显示错误信息
            if (window.location.pathname.includes('articles.html')) {
                document.getElementById('articles-container').innerHTML = `
                    <div class="error-message">
                        <i class="fas fa-exclamation-triangle"></i>
                        <h3>加载文章列表失败</h3>
                        <p>无法加载文章索引文件: ${error.message}</p>
                        <p style="margin-top: 20px; font-size: 0.9rem;">
                            请确保已创建 articles/articles.json 文件<br>
                            您可以运行根目录下的 generate-articles.js 脚本自动生成
                        </p>
                    </div>
                `;
            }
        }
        
        return this.articles;
    },
    
    // 获取所有文章
    getArticles: async function() {
        if (this.articles.length === 0) {
            await this.initArticles();
        }
        return this.articles;
    },
    
    // 根据ID获取文章
    getArticleById: async function(id) {
        if (this.articles.length === 0) {
            await this.getArticles();
        }
        return this.articles.find(article => article.id === parseInt(id));
    },
    
    // 加载文章HTML内容
    loadArticleContent: async function(filename) {
        try {
            const response = await fetch(`articles/${filename}`);
            if (!response.ok) {
                throw new Error(`文章文件 ${filename} 不存在`);
            }
            return await response.text();
        } catch (error) {
            console.error('加载文章内容失败:', error);
            return `<div class="error-message">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>文章加载失败</h3>
                <p>无法加载文章内容: ${error.message}</p>
                <p>请检查文章文件是否存在: articles/${filename}</p>
            </div>`;
        }
    },
    
    // 从文件名提取文章标题（辅助函数）
    extractTitleFromFilename: function(filename) {
        // 移除扩展名
        const nameWithoutExt = filename.replace(/\.html$/i, '');
        // 将下划线或连字符替换为空格
        const title = nameWithoutExt.replace(/[_-]/g, ' ');
        // 首字母大写
        return title.replace(/\b\w/g, char => char.toUpperCase());
    }
};