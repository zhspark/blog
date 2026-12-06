# zhouheng 个人博客

一个完全前端的中英双语个人博客，使用 React、TypeScript、Vite 和 Tailwind CSS 构建，不依赖后端或数据库。网站默认打开个人信息页，顶部固定导航栏可以在个人信息、项目、论文、比赛奖项、生活和小游戏页面之间切换。

## 部署到 GitHub Pages

仓库已配置 GitHub Actions。将代码推送到 `main` 分支后，会自动构建并发布到 GitHub Pages。首次发布前，请在仓库 **Settings → Pages → Build and deployment** 中将 Source 设为 **GitHub Actions**。

已配置自定义域名 `intzhou.com`（`public/CNAME`）。在域名服务商处设置 DNS：根域名 `@` 添加 GitHub Pages 提供的 A 记录，`www` 添加指向 `zhspark.github.io` 的 CNAME；随后在仓库 **Settings → Pages → Custom domain** 中填写 `intzhou.com` 并保存。DNS 生效且 Pages 验证通过后，可启用 Enforce HTTPS。

## 本地运行

```bash
pnpm install
pnpm dev
```

生产构建：

```bash
pnpm build
```

## 在哪里修改内容

所有主要内容都集中在 `src/content/` 文件夹。每条中英文内容使用 `{ zh: '中文', en: 'English' }` 的格式。

### 个人资料

编辑 `src/content/profile.ts`：

- `name`：姓名（目前为 zhouheng，中英文界面均显示）
- `gender`：性别
- `location`：所在地
- `email`：联系邮箱
- `bio`：中英文自我介绍

### 项目

编辑 `src/content/projects.ts`。复制 `projects` 数组中的一个完整对象即可添加新项目：

- `id`：唯一英文标识，不能与其他项目重复
- `year`：年份
- `title`：中英文标题
- `summary`：卡片上的中英文简介
- `description`：点开详情后的中英文长介绍
- `tags`：技术或主题标签
- `image`：配图路径
- `link`：可选，项目网址

### 论文

编辑 `src/content/papers.ts`。字段与项目相同，可以把 `link` 设置为论文、预印本或 DOI 地址。

### 比赛与奖项

编辑 `src/content/awards.ts`。字段与项目相同，建议在 `description` 中写明比赛主办方、团队成员与获奖过程。

### 生活动态

编辑 `src/content/life.ts`。复制 `lifePosts` 数组中的一个完整对象即可添加新动态：

- `id`：唯一英文标识
- `date`：中英文日期
- `text`：中英文动态正文
- `location`：可选的中英文地点
- `images`：图片路径数组；图片放在 `public/images/` 文件夹

### 添加或替换图片

1. 把图片放到 `public/images/` 文件夹。
2. 在对应内容文件中把 `image` 改为 `/images/文件名.jpg`。
3. 推荐使用横向图片，比例约为 3:2；JPG、PNG、WebP、SVG 均可。

示例：

```ts
image: '/images/my-project.webp',
```

## 页面与功能代码

- `src/App.tsx`：页面结构、导航、详情弹窗和中英切换
- `src/components/RacingGame.tsx`：2D 像素赛车游戏
- `src/index.css`：网站的颜色、字体、间距、响应式布局和动画
- `public/images/`：所有项目、论文与奖项图片

## 赛车操作

点击赛道或“进入赛道”后：

- `W`：加速
- `S`：倒车 / 减速
- `A` / `D`：转向
- `R`：重置赛车

游戏全部在浏览器 Canvas 中运行，不会保存成绩或上传数据。
