## 1. 架构设计

```mermaid
flowchart TD
    A["前端展示层"] --> B["React 组件"]
    B --> C["动画引擎层"]
    C --> D["CSS Animations"]
    C --> E["Canvas 烟花"]
    B --> F["交互控制层"]
    F --> G["音频控制"]
    F --> H["许愿交互"]
```

## 2. 技术说明

- 前端：React@18 + Tailwind CSS@3 + Vite
- 初始化工具：vite-init
- 后端：无
- 数据库：无（纯前端项目）
- 动画：CSS Animations + Canvas API
- 音频：HTML5 Audio API

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 生日庆祝主页面 |

## 4. 组件架构

| 组件名 | 职责 |
|--------|------|
| App | 根组件，管理页面状态和音频 |
| OpeningAnimation | 开场星光汇聚动画 |
| HeroSection | 主视觉区域，标题和装饰 |
| FloatingParticles | 爱心花瓣飘落粒子效果 |
| BlessingCarousel | 祝福语轮播展示 |
| BirthdayCake | 互动蛋糕组件 |
| Fireworks | Canvas烟花特效 |
| PhotoWall | 照片墙展示 |
| WishSection | 许愿互动区域 |
| MusicButton | 背景音乐控制按钮 |

## 5. 状态管理

使用 Zustand 管理全局状态：

- `isIntroComplete`: 开场动画是否完成
- `isCakeClicked`: 蛋糕是否被点击（触发烟花）
- `isWishOpen`: 许愿卡片是否展开
- `isMusicPlaying`: 背景音乐是否播放
- `currentBlessing`: 当前显示的祝福语索引
