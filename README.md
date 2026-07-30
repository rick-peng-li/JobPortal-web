<div align="center">
  <h1 align="center">Job Portal</h1>
  <p align="center">一个现代化的招聘求职平台</p>
</div>

## 项目介绍

Job Portal 是一个功能完整的招聘求职平台，旨在帮助求职者快速找到合适的工作岗位，同时为企业提供高效的人才招聘解决方案。系统采用前后端分离架构，前端使用 React 构建，后端使用 Node.js + Express 框架，数据库使用 MongoDB。

## 技术栈

### 前端技术
- **React 18** - 前端 UI 框架
- **Vite** - 前端构建工具
- **TypeScript** - 类型安全的 JavaScript 超集
- **Tailwind CSS** - 原子化 CSS 框架
- **React Router** - 前端路由管理
- **Zustand** - 轻量级状态管理
- **Axios** - HTTP 请求库
- **Formik + Yup** - 表单处理与验证

### 后端技术
- **Node.js** - 服务器运行时
- **Express** - Web 应用框架
- **TypeScript** - 类型安全的 JavaScript 超集
- **MongoDB + Mongoose** - NoSQL 数据库及 ODM
- **Passport.js** - 身份认证
- **JWT** - Token 认证机制
- **bcrypt** - 密码加密

## 项目架构

```
JobPortal-web/
├── client/                    # 前端项目
│   ├── src/
│   │   ├── components/        # UI 组件
│   │   │   ├── core-ui/       # 核心 UI 组件
│   │   │   ├── layouts/       # 布局组件
│   │   │   └── loaders/       # 加载组件
│   │   ├── pages/             # 页面组件
│   │   ├── services/          # API 服务层
│   │   ├── stores/            # 状态管理
│   │   ├── interfaces/        # TypeScript 接口定义
│   │   ├── hooks/             # 自定义 Hooks
│   │   └── core/              # 核心服务
│   └── public/                # 静态资源
│
├── server/                    # 后端项目
│   ├── src/
│   │   ├── controllers/       # 控制器层
│   │   ├── models/            # 数据模型
│   │   ├── routes/            # 路由定义
│   │   ├── middlewares/       # 中间件
│   │   ├── errors/            # 错误处理
│   │   ├── helpers/           # 辅助函数
│   │   ├── seeders/           # 数据种子
│   │   └── validators/        # 请求验证
│   └── public/                # 静态资源目录
│
├── docker-compose.yml         # Docker 编排配置
└── package.json               # 根 package.json
```

## 功能模块

### 1. 用户认证模块
- **注册 (Sign Up)** - 支持求职者和 HR 招聘人员两种用户类型
- **登录 (Sign In)** - 邮箱密码登录，JWT Token 认证
- **忘记密码 (Forgot Password)** - 密码找回功能
- **获取当前用户信息** - 获取已登录用户的详细信息

### 2. 职位管理模块
- **职位列表** - 分页获取所有活跃职位
- **职位搜索** - 支持关键词搜索、按类型/地点筛选
- **职位详情** - 查看单个职位的完整信息
- **创建职位** - HR 可发布新职位
- **更新职位** - 职位发布者可修改职位信息
- **删除职位** - 软删除（将职位标记为非活跃状态）

### 3. 求职申请模块
- **申请职位** - 求职者可对感兴趣的职位提交申请
- **查看申请列表** - HR 可查看某职位的所有申请人
- **我的申请** - 求职者可查看自己的申请历史
- **更新申请** - 修改申请信息

### 4. 用户管理模块
- **个人信息** - 获取当前用户的完整个人资料
- **用户详情** - 获取指定用户的基本信息
- **更新资料** - 更新用户的联系方式、偏好等信息

### 5. 企业管理模块
- **企业列表** - 分页获取所有企业信息
- **企业详情** - 查看单个企业详细信息
- **创建企业** - 注册新企业
- **更新企业** - 修改企业信息
- **删除企业** - 删除企业记录

### 6. 个人资料模块
- **求职者资料** - 包含基本信息、薪资期望等
- **教育经历** - 管理教育背景详情
- **工作经历** - 管理工作经验记录
- **技能管理** - 设置个人技能及熟练度

## 页面结构

| 页面路径 | 页面名称 | 描述 |
|---------|---------|------|
| `/` | 首页/职位列表 | 展示所有可申请职位，支持筛选和搜索 |
| `/login` | 登录页 | 用户登录入口 |
| `/register` | 注册页 | 新用户注册 |
| `/forgot-password` | 忘记密码 | 密码找回流程 |
| `/my-jobs` | 我的职位 | 求职者的申请记录 |
| `/saved-jobs` | 收藏职位 | 收藏的职位列表 |
| `/messages` | 消息中心 | 站内消息通知 |
| `/profile` | 个人资料 | 编辑个人信息 |

## API 接口设计

### 认证接口 (`/api/v1/auth`)
| 方法 | 路径 | 描述 | 认证 |
|-----|------|------|------|
| POST | `/login` | 用户登录 | 否 |
| POST | `/signup` | 用户注册 | 否 |
| GET | `/me` | 获取当前用户信息 | 是 |

### 职位接口 (`/api/v1/jobs`)
| 方法 | 路径 | 描述 | 认证 |
|-----|------|------|------|
| GET | `/` | 获取职位列表（支持分页、搜索、筛选） | 是 |
| POST | `/` | 创建新职位 | 是 |
| GET | `/:id` | 获取职位详情 | 是 |
| PUT | `/:id` | 更新职位信息 | 是 |
| DELETE | `/:id` | 删除职位（软删除） | 是 |

### 求职申请接口 (`/api/v1/job`)
| 方法 | 路径 | 描述 | 认证 |
|-----|------|------|------|
| POST | `/:id/apply` | 申请职位 | 是 |
| GET | `/:id/applications` | 获取某职位的申请人列表 | 是 |
| GET | `/applications` | 获取当前用户的申请记录 | 是 |
| PUT | `/applications/:id` | 更新申请信息 | 是 |

### 用户接口 (`/api/v1/users`)
| 方法 | 路径 | 描述 | 认证 |
|-----|------|------|------|
| GET | `/user` | 获取当前用户完整信息 | 是 |
| GET | `/:id` | 获取指定用户信息 | 是 |
| PUT | `/:id` | 更新用户信息 | 是 |

### 企业接口 (`/api/v1/companies`)
| 方法 | 路径 | 描述 | 认证 |
|-----|------|------|------|
| GET | `/` | 获取企业列表（支持分页、搜索） | 是 |
| POST | `/` | 创建新企业 | 是 |
| GET | `/:id` | 获取企业详情 | 是 |
| PUT | `/:id` | 更新企业信息 | 是 |
| DELETE | `/:id` | 删除企业 | 是 |

## 数据库模型

### 用户相关
- **UserAccount** - 用户账户（邮箱、密码、联系方式等）
- **UserType** - 用户类型（求职者/HR招聘人员）
- **UserLog** - 用户日志（登录时间、申请时间）

### 职位相关
- **JobPost** - 职位发布（职位描述、关联公司、地点等）
- **JobType** - 职位类型（全职/兼职/远程等）
- **JobLocation** - 工作地点（城市、州、国家、邮编）
- **JobPostActivity** - 求职申请记录
- **JobPostSkillSet** - 职位技能要求

### 求职者资料
- **SeekerProfile** - 求职者基本资料
- **EducationDetail** - 教育经历
- **ExperienceDetail** - 工作经历
- **SeekerSkillSet** - 求职者技能
- **SkillSet** - 技能列表

### 企业相关
- **Company** - 企业信息
- **BusinessStream** - 业务领域
- **CompanyImage** - 企业图片

## 快速开始

### 环境要求
- Node.js >= 18.18.0
- npm 或 yarn
- Docker（可选，用于容器化部署）

### 方式一：Docker 部署（推荐）

```bash
# 克隆项目
git clone <repository-url>
cd JobPortal-web

# 启动所有服务（MongoDB + Server + Client）
docker-compose up
```

启动后访问：
- 前端应用：http://localhost:5137
- 后端 API：http://localhost:5555
- MongoDB：localhost:27017

### 方式二：本地开发

#### 1. 安装依赖

```bash
# 在项目根目录执行
npm run install:all
```

#### 2. 配置环境变量

**Client 端 (.env)**
```bash
cp client/.env.example client/.env
# 编辑 client/.env
VITE_API_URL=http://localhost:5555/api/v1
```

**Server 端 (.env)**
```bash
cp server/.env.example server/.env
# 编辑 server/.env
PORT=5555
NODE_ENV=development
JWT_SECRET=your-jwt-secret-key
MONGO_URL=mongodb://localhost:27017/job-portal
```

#### 3. 启动 MongoDB

确保本地已安装并运行 MongoDB，或使用 Docker 启动：
```bash
docker run -d --name mongodb -p 27017:27017 mongo
```

#### 4. 启动开发服务器

```bash
# 在项目根目录执行（同时启动前后端）
npm run dev
```

或者分别启动：
```bash
# 启动后端
cd server && npm start

# 启动前端（新终端窗口）
cd client && npm run dev
```

## 项目脚本

| 命令 | 描述 |
|-----|------|
| `npm run install:all` | 安装前后端所有依赖 |
| `npm run install:client` | 安装前端依赖 |
| `npm run install:server` | 安装后端依赖 |
| `npm run dev` | 同时启动前后端开发服务器 |
| `npm run build` | 构建生产版本 |

## 开发说明

### 前端代码规范
- 使用 TypeScript 进行类型定义
- 遵循 React Hooks 最佳实践
- 使用 Tailwind CSS 进行样式编写
- 组件按功能模块组织
- API 请求通过 service 层统一管理

### 后端代码规范
- 使用 TypeScript 进行类型定义
- 采用 Controller - Route - Model 架构
- 使用中间件进行认证、错误处理
- 请求参数验证使用 class-validator
- 统一错误响应格式

## 许可证

ISC

## 联系方式

如有任何问题，请提交 Issue 或发送邮件至项目维护者。
