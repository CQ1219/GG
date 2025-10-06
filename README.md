# 个人作品集网站

欢迎来到我的个人作品集网站项目！这是一个现代化、响应式设计的网站，展示了我的技能、项目和联系方式。

## 项目特点

- **响应式设计**: 在所有设备上都能完美显示
- **现代化UI**: 使用Bootstrap 5和自定义CSS实现现代外观
- **交互功能**: 包含平滑滚动、表单验证和动画效果
- **模块化结构**: 清晰的文件组织结构

## 文件结构

```
MyWebProject/
│
├── index.html          # 主页面
├── README.md           # 项目说明文件
├── css/
│   └── style.css       # 自定义样式
├── js/
│   └── script.js       # JavaScript功能
└── images/             # 图片资源文件夹（目前使用占位图片）
```

## 如何使用

1. 打开 `index.html` 文件即可在浏览器中预览网站
2. 如需修改内容，请编辑相应文件：
   - `index.html` - 修改页面结构和内容
   - `css/style.css` - 修改样式和布局
   - `js/script.js` - 修改交互功能

## 技术栈

- HTML5
- CSS3 (含Bootstrap 5框架)
- JavaScript (ES6+)
- 响应式设计
- 现代UI组件

## 功能说明

- 平滑滚动导航
- 响应式布局
- 表单验证与消息提示
- 卡片悬停效果
- 页面加载动画
- 视口动画
- 项目详情模态框
- 暗色/亮色主题切换
- 回到顶部按钮
- 动态时间显示
- 粒子背景效果（即将推出）

## 自定义指南

### 更改个人信息
编辑 `index.html` 中的以下部分：
- 姓名、联系方式
- 项目描述
- 技能列表

### 更改样式
- 主题颜色：修改 `css/style.css` 中的 CSS 变量
- 字体和布局：在 `css/style.css` 中调整样式
- 动画效果：修改 `js/script.js` 中的动画参数

### 添加新项目
在 `index.html` 的项目部分添加新的卡片，格式如下：
```html
<div class="col-md-6 col-lg-4">
    <div class="card h-100 shadow-sm project-card">
        <img src="project-image-url" class="card-img-top" alt="Project Name">
        <div class="card-body">
            <h5 class="card-title">项目名称</h5>
            <p class="card-text">项目描述</p>
            <a href="#" class="btn btn-primary">查看详情</a>
        </div>
    </div>
</div>
```

## 浏览器兼容性

- Chrome (最新版本)
- Firefox (最新版本)
- Safari (最新版本)
- Edge (最新版本)

该项目已准备就绪，可作为个人或公司网站的基础模板使用。