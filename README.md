# 风险评估报告 - 跳板页

一个用于规避微信浏览器限制的中间跳板页面，引导用户在外部浏览器中访问完整的风控报告服务。

## 功能特性

- **微信环境检测**：自动识别微信内置浏览器，显示引导提示
- **智能跳转**：非微信环境下，保留原始路径和参数跳转至目标域名
- **合规声明**：页面包含必要的法律合规说明，明确服务边界
- **响应式设计**：适配移动端和桌面端

## 技术栈

- React 19
- TypeScript
- Tailwind CSS 4
- Vite 6
- Cloudflare Workers

## 运行逻辑

```
用户访问: https://yxc.scmeteorite.com/queryReport?linkId=xxx
                            ↓
                      检测浏览器环境
                            ↓
            ┌───────────────┴───────────────┐
            ↓                               ↓
        微信浏览器                       其他浏览器
            ↓                               ↓
    点击按钮后显示                    点击按钮后跳转至
    引导遮罩层图片              https://yxc.scyunshi.com/queryReport?linkId=xxx
```

## 配置说明

修改 `src/App.tsx` 中的 `TARGET_DOMAIN` 常量即可更改目标跳转域名：

```typescript
const TARGET_DOMAIN = 'https://yxc.scyunshi.com'
```

微信环境引导图片位于 `public/wx_alert.png`，可根据需要替换。

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 部署到 Cloudflare Workers

### 前置条件

1. 安装 [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/)
2. 登录 Cloudflare 账户：

```bash
npx wrangler login
```

### 部署命令

```bash
npm run deploy
```

### 自定义域名

部署完成后，可在 Cloudflare Dashboard 中为 Worker 绑定自定义域名。

## 项目结构

```
├── public/
│   ├── vite.svg          # 网站图标
│   └── wx_alert.png      # 微信环境引导图片
├── src/
│   ├── App.tsx           # 主页面组件
│   ├── index.css         # 全局样式
│   ├── main.tsx          # 入口文件
│   └── vite-env.d.ts     # TypeScript 类型声明
├── index.html            # HTML 模板
├── package.json          # 依赖配置
├── tsconfig.json         # TypeScript 配置
├── vite.config.ts        # Vite 配置
└── wrangler.jsonc        # Cloudflare Workers 配置
```

## Cloudflare 配置说明

`wrangler.jsonc` 关键配置：

| 配置项 | 说明 |
|--------|------|
| `name` | Worker 名称，用于生成 `*.workers.dev` 子域名 |
| `assets.directory` | 静态资源目录，指向 Vite 构建输出 |
| `assets.not_found_handling` | 设为 `single-page-application` 以支持 SPA 路由 |

## License

MIT
