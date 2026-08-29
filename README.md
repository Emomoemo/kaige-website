# 个人 Research & Music 网站

这个文件夹已经包含一个可以直接打开的个人网站版本：

- `index.html`：页面内容，替换姓名、简介、research、B站链接和 PDF 琴谱链接。
- `styles.css`：网站外观。
- `script.js`：评论、回复、点赞、删除交互。
- `public/hero-music-research.png`：首页视觉图。
- `dist/server/index.js`：部署到支持 Cloudflare Worker / Sites 环境时使用的后端版本。
- `.openai/hosting.json` 和 `drizzle/0001_comments.sql`：线上评论区需要的数据库配置。

本地预览最简单的方法：在 VS Code 中右键 `index.html`，选择在浏览器中打开。

注意：直接双击打开时，评论区使用你自己浏览器里的演示数据。要让所有访客共享评论、回复和点赞，需要部署到带数据库的环境，并设置 `ADMIN_DELETE_KEY` 作为管理员删除密码。
