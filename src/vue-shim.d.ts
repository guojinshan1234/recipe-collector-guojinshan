// src/vue-shim.d.ts
declare module '*.vue' {
  // 导入 Vue 官方的组件类型定义
  import type { DefineComponent } from 'vue';
  // 声明 .vue 文件导出的是 Vue 组件
  const component: DefineComponent<{}, {}, any>;
  export default component;
}