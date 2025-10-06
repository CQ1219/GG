# 软件工程专业介绍网站

欢迎使用软件工程专业介绍网站项目！这是一个现代化、响应式设计的专业信息展示网站，旨在为学生、教育工作者和行业从业者提供全面的软件工程专业信息。

## 项目特点

- **全面的专业介绍** - 详细阐述软件工程专业的各个方面
- **响应式设计** - 在所有设备上都能完美显示
- **现代化UI** - 使用Bootstrap 5和自定义CSS实现现代外观
- **丰富的交互功能** - 包含平滑滚动、表单验证和动画效果
- **模块化结构** - 清晰的页面组织结构

## 目录结构

```
SoftwareEngineeringWebsite/
├── index.html          # 主页面
├── test.html           # 功能测试页面
├── README.md           # 项目说明文件
├── css/
│   ├── style.css       # 主样式文件
│   └── theme.css       # 主题样式文件
├── js/
│   └── script.js       # JavaScript功能
└── images/             # 图片资源文件夹（预留）
```

## 功能模块

### 1. 专业介绍
详细介绍软件工程专业的定义、特点和学习内容，包括技术基础、团队协作和工程实践三个方面。

### 2. 课程体系
展示完整的课程结构，包括：
- 编程基础课程
- 系统设计课程
- 数据库与网络课程
- 新技术方向课程
- 项目管理课程
- 创新实践课程

### 3. 职业前景
分析软件工程专业的就业方向、薪资水平和发展前景，为学生提供职业规划参考。

### 4. 核心技能
以进度条形式展示软件工程师所需的核心技能，包括技术技能和软技能。

### 5. 学习资源
推荐优质的学习资源，包括经典教材、在线学习平台和开源项目平台。

### 6. 咨询服务
提供在线咨询服务，学生可以提交关于入学、课程、职业规划等方面的问题。

## 技术栈

- HTML5
- CSS3 (含Bootstrap 5框架)
- JavaScript (ES6+)
- 响应式设计
- 现代UI组件

## 主要功能

- 平滑滚动导航
- 响应式布局
- 表单验证与消息提示
- 明暗主题切换
- 技能进度条动画
- 课程卡片交互效果
- 页面加载动画
- 滚动触发动画
- 回到顶部按钮

## 浏览器兼容性

- Chrome (最新版本) ✓
- Firefox (最新版本) ✓
- Safari (最新版本) ✓
- Edge (最新版本) ✓

## 自定义指南

### 更改专业信息
编辑 `index.html` 中的以下部分：
- 专业介绍内容
- 课程体系详情
- 职业前景数据
- 学习资源链接

### 个性化样式
- 主题颜色：修改 `css/style.css` 中的 CSS 变量
- 布局调整：在 `css/style.css` 中调整样式
- 动画效果：修改 `js/script.js` 中的动画参数

### 添加新内容
在 `index.html` 中按现有结构添加新内容：

```html
<div class="col-md-6 col-lg-4">
    <div class="card h-100 shadow-sm course-card">
        <div class="card-body">
            <div class="d-flex align-items-center mb-3">
                <div class="course-icon bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 50px; height: 50px;">
                    <i class="bi bi-code fs-4"></i>
                </div>
                <h4 class="card-title mb-0">课程分类</h4>
            </div>
            <ul class="list-unstyled">
                <li class="mb-2"><i class="bi bi-check-circle-fill text-success me-2"></i>课程名称</li>
            </ul>
        </div>
    </div>
</div>
```

## 使用说明

1. 将整个 `SoftwareEngineeringWebsite` 文件夹部署到Web服务器
2. 或直接在浏览器中打开 `index.html` 文件进行预览
3. 所有功能均在本地运行，无需后端服务器支持

## 扩展建议

- 集成后端API以支持实时咨询回复
- 添加更多交互式数据可视化组件
- 整合在线学习平台的API获取最新课程信息
- 添加多语言支持

这个软件工程专业介绍网站为教育机构和专业学生提供了一个功能完备、美观易用的专业信息展示平台。