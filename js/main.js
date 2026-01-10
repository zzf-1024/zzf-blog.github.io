// 主JavaScript文件 - 包含通用功能

// 等待DOM完全加载
document.addEventListener('DOMContentLoaded', function() {
    // 为所有链接添加点击反馈
    const links = document.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            // 如果链接是外部链接，不做特殊处理
            if (this.href && !this.href.includes(window.location.hostname) && !this.href.startsWith('#')) {
                return;
            }
            
            // 添加简单的点击反馈效果
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });
    
    // 为模块卡片添加随机背景色效果
    const moduleCards = document.querySelectorAll('.module-card');
    moduleCards.forEach((card, index) => {
        // 为每个卡片添加轻微的颜色变化
        const hue = (index * 40) % 360;
        const bgColor = `hsla(${hue}, 60%, 97%, 0.7)`;
        
        // 创建背景元素
        const bgElement = document.createElement('div');
        bgElement.style.position = 'absolute';
        bgElement.style.top = '0';
        bgElement.style.left = '0';
        bgElement.style.width = '100%';
        bgElement.style.height = '100%';
        bgElement.style.background = bgColor;
        bgElement.style.opacity = '0';
        bgElement.style.transition = 'opacity 0.3s';
        bgElement.style.zIndex = '1';
        bgElement.style.borderRadius = '12px';
        
        card.appendChild(bgElement);
        
        // 鼠标悬停时显示背景色
        card.addEventListener('mouseenter', function() {
            bgElement.style.opacity = '1';
        });
        
        card.addEventListener('mouseleave', function() {
            bgElement.style.opacity = '0';
        });
    });
    
    // 简单的控制台欢迎信息
    console.log('个人博客系统已加载完成！');
    console.log('这是一个自动读取HTML文章的博客系统。');
    
    // 检查本地存储中是否有访问记录
    const lastVisit = localStorage.getItem('lastVisit');
    const now = new Date().toLocaleString();
    
    if (lastVisit) {
        console.log(`上次访问时间: ${lastVisit}`);
    } else {
        console.log('欢迎首次访问！');
    }
    
    // 更新访问时间
    localStorage.setItem('lastVisit', now);
    
    // 添加页面加载动画
    document.body.classList.add('loaded');
});