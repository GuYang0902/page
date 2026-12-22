import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://blog.guyang.site',
  // 静态输出：所有页面构建期生成 HTML，不依赖运行时服务
  output: 'static',
  build: {
    format: 'directory',
  },
  // 站点级配置集中在这里，改动只影响构建，不动业务代码
});
