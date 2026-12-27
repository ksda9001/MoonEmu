# MoonEmu

[English](README.en.md) · 简体中文

纯静态的 Three.js 交互月球展示：可旋转、缩放的月球模型，配合方向光、电影色调映射与缓慢流转的星空。


## 第一次体验

按下文启动本地服务后访问 `http://127.0.0.1:8000/`。等待加载遮罩消失，拖动月球查看不同视角、滚轮或双指缩放；改变窗口尺寸，场景应始终铺满视口。无需账户、配置服务或保存模拟状态。

**如果始终停留在加载画面或月球不显示：** 确认浏览器能访问 Three.js r128、OrbitControls 和远程月面纹理，并支持 WebGL。开发者工具的 Console/Network 可帮助定位被阻拦的 CDN 或图片请求。仅在本地启动服务器不会让外部资源自动变成离线资源。

## 体验

- 鼠标拖动改变视角，滚轮缩放；触控手势由 OrbitControls 处理。
- 月球和星空缓慢自转，窗口缩放时自动更新画面。

## 本地预览

需要支持 WebGL 的浏览器及可正常访问外部资源的网络。在仓库根目录运行任意静态服务器，例如：

```bash
python -m http.server 8000
``

打开 http://127.0.0.1:8000/。无 npm 依赖安装或构建步骤。

## 源码与资源

- [index.html](index.html)：入口、加载资源与加载提示。
- [app.js](app.js)：Three.js 场景、光照、月球、星空和交互。
- [style.css](style.css)：全屏显示布局。

Three.js r128 和 OrbitControls 通过 CDN 加载，月面纹理来自 [Three.js 示例资源](https://github.com/mrdoob/three.js/tree/master/examples/textures/planets)。离线或第三方资源不可访问时，页面可能无法正常呈现。该项目是艺术性展示，不是精确天文模拟。

## 许可

未找到仓库独立 LICENSE。代码与外部纹理/依赖许可需分别确认。
