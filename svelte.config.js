import adapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),
  kit: {
    // Vercelのビルド環境がNode 26等でもランタイムを固定（自動判定の失敗を回避）
    adapter: adapter({
      runtime: 'nodejs22.x'
    })
  }
};

export default config;
