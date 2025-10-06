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
    showMessage(`感谢您的消息，${name}！我们会尽快回复您。`, 'success');
    
    // 重置表单
    this.reset();
});

// 显示消息函数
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

// 项目卡片动画
document.addEventListener('DOMContentLoaded', function() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
    });
    
    // 添加延时动画效果
    setTimeout(() => {
        projectCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }, 500);
});

// 滚动动画
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.card, .hero-section h1, .hero-section p, .about-content');
    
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

// 技能卡片悬停效果增强
const skillCards = document.querySelectorAll('.card');
skillCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// 添加项目详细信息模态框功能
document.querySelectorAll('.project-card .btn').forEach((button, index) => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        // 创建模态框HTML
        const modalHTML = `
            <div class="modal fade" id="projectModal" tabindex="-1" aria-labelledby="projectModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="projectModalLabel">${this.parentElement.querySelector('h5').textContent}</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <img src="${this.parentElement.querySelector('img').src}" class="img-fluid mb-3" alt="Project Image">
                            <p>${this.parentElement.querySelector('p').textContent}</p>
                            <h6>技术栈:</h6>
                            <ul>
                                <li>HTML5, CSS3, JavaScript</li>
                                <li>React.js / Vue.js</li>
                                <li>Node.js</li>
                                <li>MongoDB</li>
                            </ul>
                            <h6>项目亮点:</h6>
                            <ul>
                                <li>响应式设计，支持所有设备</li>
                                <li>优化的性能和用户体验</li>
                                <li>安全的用户认证系统</li>
                                <li>实时数据更新功能</li>
                            </ul>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">关闭</button>
                            <button type="button" class="btn btn-primary">访问项目</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // 添加模态框到页面
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        // 显示模态框
        const modal = new bootstrap.Modal(document.getElementById('projectModal'));
        modal.show();
        
        // 模态框隐藏时移除元素
        document.getElementById('projectModal').addEventListener('hidden.bs.modal', function() {
            this.remove();
        });
    });
});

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
}

// 检查本地存储中的主题设置
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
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

// 添加粒子背景效果
function createParticles() {
    const container = document.querySelector('.hero-section');
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // 随机大小
        const size = Math.random() * 10 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // 随机位置
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        // 随机动画延迟
        particle.style.animationDelay = `${Math.random() * 15}s`;
        
        container.appendChild(particle);
    }
}

// 页面加载后创建粒子
document.addEventListener('DOMContentLoaded', createParticles);