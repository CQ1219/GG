// 表单提交处理
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // 获取表单数据
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // 简单验证
    if (!name || !email || !subject || !message) {
        showMessage('请填写所有字段！', 'danger');
        return;
    }
    
    // 邮箱格式验证
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showMessage('请输入有效的邮箱地址！', 'danger');
        return;
    }
    
    // 这里可以添加实际的表单提交逻辑
    // 目前只是显示一个成功消息
    showMessage(`感谢您的咨询，${name}！我们会尽快回复您。`, 'success');
    
    // 重置表单
    this.reset();
});

// 显示消息函数
function showMessage(message, type) {
    // 创建消息元素
    const messageDiv = document.createElement('div');
    messageDiv className = `alert alert-${type} mt-3`;
    messageDiv.id = 'messageAlert';
    messageDiv.innerHTML = message;
    
    // 找到表单容器并插入消息
    const formContainer = document.getElementById('contactForm').parentElement;
    const existingAlert = document.getElementById('messageAlert');
    
    if (existingAlert) {
        existingAlert.remove();
    }
    
    formContainer.insertBefore(messageDiv, document.getElementById('contactForm'));
    
    // 3秒后自动移除消息
    setTimeout(() => {
        if (document.getElementById('messageAlert')) {
            document.getElementById('messageAlert').remove();
        }
    }, 3000);
}

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        window.scrollTo({
            top: targetElement.offsetTop - 70,
            behavior: 'smooth'
        });
    });
});

// 导航栏活动状态
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// 滚动动画
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.card, .hero-section h1, .hero-section p, .career-item');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.classList.add('animated');
        }
    });
};

window.addEventListener('scroll', animateOnScroll);
document.addEventListener('DOMContentLoaded', animateOnScroll);

// 页面加载动画
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// 课程卡片悬停效果
const courseCards = document.querySelectorAll('.course-card');
courseCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// 资源卡片悬停效果
const resourceCards = document.querySelectorAll('.resource-card');
resourceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// 技能进度条动画
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    
    skillBars.forEach(bar => {
        // 获取数据宽度
        const width = bar.getAttribute('data-width');
        
        // 动画效果
        const animate = () => {
            let currentWidth = 0;
            const interval = setInterval(() => {
                if (currentWidth >= width) {
                    clearInterval(interval);
                } else {
                    currentWidth++;
                    bar.style.width = currentWidth + '%';
                }
            }, 20);
        };
        
        // 当元素进入视口时开始动画
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animate();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(bar.parentElement);
    });
}

// 页面加载后启动技能条动画
document.addEventListener('DOMContentLoaded', animateSkillBars);

// 添加回到顶部按钮
window.addEventListener('scroll', function() {
    const scrollTopButton = document.getElementById('scrollTop');
    
    if (window.pageYOffset > 300) {
        if (!scrollTopButton) {
            const button = document.createElement('button');
            button.id = 'scrollTop';
            button.innerHTML = '<i class="bi bi-arrow-up"></i>';
            button.className = 'btn btn-primary position-fixed rounded-circle';
            button.style.cssText = 'bottom: 20px; right: 20px; z-index: 1000; display: block; width: 50px; height: 50px;';
            
            button.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
            
            document.body.appendChild(button);
        } else {
            scrollTopButton.style.display = 'block';
        }
    } else {
        if (scrollTopButton) {
            scrollTopButton.style.display = 'none';
        }
    }
});

// 添加动态时间显示
function updateDateTime() {
    const now = new Date();
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
    };
    const dateTimeString = now.toLocaleDateString('zh-CN', options);
    
    let dateTimeElement = document.getElementById('dateTime');
    if (!dateTimeElement) {
        // 创建时间显示元素并添加到页脚
        const footer = document.querySelector('footer .container');
        const timeDiv = document.createElement('div');
        timeDiv.id = 'dateTime';
        timeDiv.className = 'mt-3';
        timeDiv.style.fontSize = '0.9em';
        timeDiv.style.opacity = '0.8';
        footer.appendChild(timeDiv);
        dateTimeElement = timeDiv;
    }
    
    dateTimeElement.textContent = `当前时间: ${dateTimeString}`;
}

// 每秒更新时间
setInterval(updateDateTime, 1000);
updateDateTime(); // 立即显示时间

// 添加暗色主题切换功能
function toggleTheme() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        body.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    } else {
        body.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
    
    // 更新主题图标
    const themeIcon = document.getElementById('themeIcon');
    if (currentTheme === 'dark') {
        themeIcon.className = 'bi bi-moon-stars';
    } else {
        themeIcon.className = 'bi bi-sun';
    }
}

// 检查本地存储中的主题设置
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        document.getElementById('themeIcon').className = 'bi bi-sun';
    }
});

// 修复消息显示函数中的错误
function showMessage(message, type) {
    // 创建消息元素
    const messageDiv = document.createElement('div');
    messageDiv.className = `alert alert-${type} mt-3`;
    messageDiv.id = 'messageAlert';
    messageDiv.innerHTML = message;
    
    // 找到表单容器并插入消息
    const formContainer = document.getElementById('contactForm').parentElement;
    const existingAlert = document.getElementById('messageAlert');
    
    if (existingAlert) {
        existingAlert.remove();
    }
    
    formContainer.insertBefore(messageDiv, document.getElementById('contactForm'));
    
    // 3秒后自动移除消息
    setTimeout(() => {
        if (document.getElementById('messageAlert')) {
            document.getElementById('messageAlert').remove();
        }
    }, 3000);
}

// 添加动画类到元素
function addAnimationClass() {
    const animatedElements = document.querySelectorAll('.course-card, .resource-card, .career-item, .salary-box');
    
    animatedElements.forEach((element, index) => {
        // 添加延时动画效果
        setTimeout(() => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            
            // 触发重排
            element.offsetHeight;
            
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// 页面加载后启动动画
document.addEventListener('DOMContentLoaded', addAnimationClass);

// 添加滚动视差效果
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.style.transform = `translateY(${rate}px)`;
    }
});