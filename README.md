# Doudou 个人作品集与在线简历

参考 [ManvsMachine](https://mvsm.com/) 的克制导航、紧密图墙与画面叠字，以个人介绍、AE / AI / 3D 作品、在线简历和联系方式组织内容。未复制参考站的作品素材。

## 本地运行

```bash
npm install
npm run dev
```

生产构建：`npm run build`，预览构建：`npm run preview`。

## 页面

- `/`：个人介绍、作品筛选与项目详情、联系方式。
- `/resume.html`：独立个人简历，支持直接访问、返回作品集与简历打印。
- 旧的 `/#resume` 链接自动跳转到 `/resume.html`。
- `vite.config.js` 配置两个 HTML 构建入口，生产构建同时输出两页。

## 内容与功能

- `src/profile.js`：展示姓名、个人介绍、所在地、邮箱、微信、电话、工作经历、教育背景、工具技能和外部平台链接。空字段显示“待补充”，未虚构履历。
- `src/site.js`：两页共享的资料渲染与深浅主题切换。
- `src/resume.js`：独立简历页、首屏三维形态、创作方向视觉预览与滚动动效。
- `src/resume-design.css`：简历页独立视觉系统、姓名首屏、不等比例创作索引、履历排版、手机与打印适配。
- `DESIGN_REVIEW.md`：本轮简历页改版前审查、设计决策与验证边界。
- `src/profile-view.js`：将个人资料渲染为首页、在线简历与联系区，使用文字节点输出个人资料。
- `src/projects.js`：项目标题、分类、封面、介绍、个人职责、使用工具、时间、制作过程、图片与视频。现有六个项目仍为明确标注的示意内容。
- `src/artworks.js`：原创 Canvas 示意封面及悬停预览。AI 类封面为程序绘制的创作方向示意，不是用户的 AI 作品。
- `src/three-art.js`：Three.js 实时三维示意；详情支持拖动旋转，WebGL 不可用时展示简化几何封面。
- `src/main.js`：分类筛选、GSAP Flip、入场与滚动动画、项目详情及键盘导航。
- `src/style.css`：图墙、深浅主题、项目详情与原有响应式布局。
- `src/personal.css`：个人介绍、在线简历、联系区、手机布局与 A4 打印样式。

## 替换真实作品

素材放入 `public/media/`，在 `src/projects.js` 中设置对应字段：

```js
{
  // 保留唯一 id 与 ae / ai / 3d 分类，替换项目文案。
  status: 'published',
  cover: { type: 'image', src: '/media/cover.jpg', alt: '封面说明' },
  role: '本人实际承担的职责',
  tools: ['实际使用的软件'],
  year: '项目年份',
  process: '创作思路、制作过程与成果',
  media: [
    { type: 'video', src: '/media/project.mp4', poster: '/media/poster.jpg', caption: '完整影片' },
    { type: 'image', src: '/media/process.jpg', caption: '制作过程' },
  ],
}
```

图片支持替换封面；视频封面静音循环预览并尊重减少动态效果偏好，详情中的视频使用原生播放控件。分类数量自动更新。没有真实素材时继续显示示意封面。

简历页的 AE、AI、3D 视觉索引分别进入 `/?category=ae#work`、`/?category=ai#work`、`/?category=3d#work`，首次加载直接显示对应分类，不播放分类切换动画。

## 简历导出

在 `/resume.html` 点击“打印 / 保存 PDF”调用浏览器打印，选择保存为 PDF。打印版只包含简历与联系信息，隐藏作品图墙、导航和交互按钮，不请求外部服务。

姓名和介绍仍沿用首版示意，工作教育经历与联系方式尚待本人提供。当前无上传后台，资料保存在本地配置文件中；未配置邮箱时不显示虚构邮件链接。字体本地托管，3D 模块单独分包。
