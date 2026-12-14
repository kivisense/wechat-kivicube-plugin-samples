# 跨分包异步加载 Kivicube 插件

微信小程序的单个分包有 2 MB 的大小限制。如果把 Kivicube 插件和 AR 业务页面放在同一个分包里，插件体积接近上限时，就很难再放下业务代码和图片等资源。

本示例把插件单独放在 `Kivicube` 分包，AR 页面放在 `business` 分包。两个分包分别计算大小，业务页面通过微信的[分包异步化](https://developers.weixin.qq.com/miniprogram/dev/framework/subpackages/async.html)机制使用插件。

## 为什么 Kivicube 分包里有一个占位页？

插件在 [app.json](./app.json) 的 `Kivicube` 分包中声明，由微信负责加载，无需把插件源码复制到目录中。

微信开发者工具在预览时根据已注册的页面检查 `preloadRule`。如果 `pages` 为空，预览会报 `Kivicube/ 未找到`。因此请保留 `placeholder` 占位页。它无需跳转，也不承载业务逻辑，AR 页面和交互仍放在 `business` 分包。

## 为什么在首页预下载插件分包？

为了缩短用户进入 AR 页面后的等待时间，示例在 [app.json](./app.json) 中配置了 `preloadRule`。进入首页 `pages/index/index` 后，微信会在后台预下载 `Kivicube` 分包。`network` 设为 `all`，因此使用移动网络时也会预下载。

根据微信的[分包预下载规则](https://developers.weixin.qq.com/miniprogram/dev/framework/subpackages/preload.html)，同一个包内的页面共享 2 MB 的预下载额度。插件体积已经接近这个上限，所以首页只预下载 `Kivicube`，等用户点击进入 AR 页面时再加载 `business`。

## 业务页面如何使用插件？

1. 在 [业务页面配置](./business/pages/index.json) 中，通过 `usingComponents` 引用 `plugin://kivicube/kivicube-scene`。其中小写的 `kivicube` 是插件别名，无需在 `business` 分包重复声明插件。
2. 在同一文件中，通过 `componentPlaceholder` 为 `kivicube-scene` 指定占位组件 `view`。如果插件还没加载完成，微信会先渲染占位组件，加载完成后自动替换为场景组件。
3. 在 [业务页面模板](./business/pages/index.wxml) 中直接使用 `<kivicube-scene>`，通过 `scene-id` 指定要展示的 AR 场景。

## 什么时候显示扫描框？

分包下载完成后，AR 场景还需要初始化。示例通过 `hide-loading` 和 `hide-scan` 关闭插件内置提示，由[业务页面](./business/pages/index.js)根据场景事件控制显示。

- 进入页面时显示「加载中...」，收到 `sceneStart` 后切换为扫描框。
- 识别到目标时（`tracked`）隐藏扫描框，丢失追踪时（`lostTrack`）重新显示。
- 加载期间收到 `error` 时显示「场景加载失败」。

## 为什么把扫描框图片放在本地？

示例特意把 [thumbnail.png](./business/pages/thumbnail.png) 放在 `business` 分包中，用来演示拆分前后的体积差异。按图片约 290 KB、Kivicube 插件约 1900 KB 估算，两者放在同一个分包中就会超过微信的 2 MB 上限。拆分后，图片和插件分别计入各自的分包。

实际项目中，建议将图片等静态素材放在服务器或 CDN 上，按需加载，减少对分包空间的占用。

用微信开发者工具导入当前目录，点击首页的「进入业务分包，异步加载 AR 场景」即可体验。
