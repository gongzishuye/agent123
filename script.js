// ========================================
// OpenClaw 聚合导航 - 交互脚本
// ========================================

(function() {
    'use strict';

    // ========================================
    // 返回顶部按钮
    // ========================================

    const backToTopButton = document.getElementById('backToTop');
    const SCROLL_THRESHOLD = 300;

    function toggleBackToTopButton() {
        if (window.scrollY > SCROLL_THRESHOLD) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    }

    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // 初始化
    if (backToTopButton) {
        window.addEventListener('scroll', toggleBackToTopButton);
        backToTopButton.addEventListener('click', scrollToTop);
        toggleBackToTopButton(); // 初始检查
    }

    // ========================================
    // 平滑滚动导航
    // ========================================

    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ========================================
    // 外部链接打开方式确认（可选）
    // ========================================

    const externalLinks = document.querySelectorAll('a[href^="http"][target="_blank"]');

    externalLinks.forEach(link => {
        // 添加安全属性
        link.setAttribute('rel', 'noopener noreferrer');
    });

    // ========================================
    // 卡片点击追踪（可选，用于分析）
    // ========================================

    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        card.addEventListener('click', function() {
            const cardTitle = this.querySelector('.card-title')?.textContent || '未知卡片';

            // 这里可以添加分析代码，例如：
            // console.log('点击了:', cardTitle);
            // gtag('event', 'click', { 'card_title': cardTitle });
        });
    });

    // ========================================
    // 键盘导航增强
    // ========================================

    document.addEventListener('keydown', function(e) {
        // Home/End 键快速跳转
        if (e.key === 'Home') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (e.key === 'End') {
            e.preventDefault();
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        }
    });

    // ========================================
    // 性能优化：延迟加载（预留接口）
    // ========================================

    // 如果将来需要添加图片或其他资源，可以使用 Intersection Observer
    /*
    const observerOptions = {
        root: null,
        rootMargin: '50px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 加载内容
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    */

})();
