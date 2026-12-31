#  iRingo: 🗺️ MapKit

开发版 Loon 订阅已改用 [iRingo.MapKit.dev.lpx](https://gist.githubusercontent.com/VirgilClyne/b7524906119fa250bc933cc9a08e939a/raw/iRingo.MapKit.dev.lpx)。原 `.dev.plugin` 用户请重新订阅。

在支持改写地图请求的系统中，安装开发版脚本模块，启用 HTTPS 解密，打开[偏好面板](https://nsringo.github.io/preferences/)并选择 MapKit。新安装默认优先读取持久化设置，之前选择了 `Argument` 的用户可以切换为 `PersistentStore`。纯 Rewrite 版不提供面板。

iOS 27.2 起，地图服务启用证书固定。偏好面板仍可保存设置，但无法恢复地图请求改写。
