# THDK 车队宣传网站（GitHub Pages 静态版）

本仓库是车队宣传网站的静态版本，部署在 GitHub Pages 上。**所有文字和图片都存放在 `content.json` 与 `assets/images/` 中**，无需懂代码即可更新。

## 一、怎么改文字 / 图片（三种方式任选）

### 方式 1：Pages CMS 图形界面（推荐给不懂代码的协作者）

1. 打开 [pagescms.org](https://pagescms.org)，用 GitHub 账号登录
2. 选择本仓库，即可看到中文表单界面：品牌名、首屏标题、赛车卡片、车手、成绩、图集……逐项填写
3. 点保存 → 自动提交到仓库 → GitHub Pages 自动更新（约 1~2 分钟）
4. 修改后访问 `https://你的用户名.github.io/仓库名/` 查看效果

### 方式 2：GitHub 网页直接编辑

- **改文字**：打开 `content.json` → 点右上角铅笔图标 → 修改对应字段 → Commit changes
- **换图片**：进入 `assets/images/` → Add file → Upload files → 上传**同名**文件覆盖（如 `hero.jpg`）
- **新增图集图片**：先在 `assets/images/` 上传图片，再编辑 `content.json` 的 `gallery` 列表加一条

### 方式 3：本地修改后推送（适合会用 git 的成员）

```bash
git clone https://github.com/你的用户名/仓库名.git
# 修改 content.json 或替换图片
git add . && git commit -m "更新内容" && git push
```

## 二、content.json 常用字段速查

| 字段 | 内容 | 说明 |
|------|------|------|
| `brand` / `brandEn` | 品牌名 | 顶部与页脚 |
| `heroTitle` / `heroSubtitle` | 首屏标语 | |
| `heroImage` | 首屏大图 | 建议 16:9，≤2MB |
| `stats` | 首屏 4 个数据 | `num` 数字 / `label` 说明 |
| `aboutText` / `aboutImage` | 车队介绍 | 图建议 4:3 |
| `cars` | 3 张赛车卡片 | `tags` 用逗号分隔 |
| `drivers` | 车手卡片 | `statsText` 格式：`4.9 iRating 评级 · 32 生涯胜场 · 180 参赛场次` |
| `results` | 赛事成绩 | 年份 / 赛事名 / 名次 |
| `gallery` | 车队图集 | `src` 图片路径 / `caption` 说明 |
| `contactPhone` 等 | 联系方式 | 5 项均可改 |

> ⚠️ JSON 格式注意：冒号和逗号是英文半角；字符串必须用英文双引号包裹；最后一项后面不能有逗号。改坏了网站会显示默认内容，不会白屏——修正格式即可恢复。

## 三、图片规范

- 位置：`assets/images/`，文件名用英文小写 + 连字符（如 `team-2026.jpg`）
- 首屏大图 16:9（建议 1920×1080）；介绍配图 4:3；图集任意，统一裁剪观感更好
- 单张 ≤ 2MB，过大请先压缩（推荐 [squoosh.app](https://squoosh.app)）

## 四、开启 GitHub Pages（首次部署）

1. 仓库页面 → **Settings** → 左侧 **Pages**
2. **Source** 选 `Deploy from a branch`
3. **Branch** 选 `main`，目录选 `/ (root)` → Save
4. 等 1~2 分钟，访问 `https://你的用户名.github.io/仓库名/`

## 五、申请表单（可选）

表单当前使用 [Formspree](https://formspree.io) 免费版接收（每月 50 条）：

1. 注册 Formspree → New form → 得到形如 `https://formspree.io/f/abcdwxyz` 的地址
2. 编辑 `index.html`，把 `action="https://formspree.io/f/你的表单ID"` 中的 `你的表单ID` 换成你的
3. 提交的申请会发到你的注册邮箱

## 六、自定义域名（可选）

1. 域名 DNS 添加两条记录：`A` 记录指向 `185.199.108.153`、`185.199.109.153`（另有 `.110` / `.111`）
2. 仓库根目录新建 `CNAME` 文件，内容一行：你的域名
3. Settings → Pages → Custom domain 填入域名 → 勾选 Enforce HTTPS

## 七、协作者权限

仓库 → Settings → Collaborators → Add people，输入对方 GitHub 用户名。对方接受邀请后即可用 Pages CMS 一起编辑。

## 八、常见问题

| 问题 | 解决 |
|------|------|
| 改完没生效 | Pages 部署需要 1~2 分钟；仓库 Actions 页可看部署状态；浏览器 Ctrl+F5 强刷 |
| 网站显示默认内容不显示我改的 | `content.json` 格式错了（多半是中文逗号/缺引号），检查 JSON 格式 |
| 图片不显示 | 检查路径大小写（`assets/images/xxx.jpg` 必须与文件名完全一致） |
| Pages 打不开 404 | Settings → Pages 确认 Branch 选了 main / (root)，并等部署完成 |
| 想回退某次修改 | 打开文件的 History → 点旧版本 → 右上 Revert |
