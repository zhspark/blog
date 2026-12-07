export type LocalizedText = { zh: string; en: string };

export type ContentItem = {
  id: string;
  year: string;
  title: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  tags: LocalizedText[];
  image: string;
  imagePosition?: string;
  link?: string;
};

export const projects: ContentItem[] = [
  {
    id: "photo",
    year: "2026",
    title: { zh: "映迹", en: "yingji" },
    summary: {
      zh: "一个多功能图文管理软件",
      en: "A multi‑functional graphic management software",
    },
    description: {
      zh: "项目背景\n映迹是一款围绕个人照片与视频打造的回忆整理应用。项目希望把分散在设备中的影像资料，转化为可浏览、可编辑、可分享的个人记忆内容，涵盖图库、回忆书、故事创作和视频剪辑等场景。\n解决的问题\n项目整合了照片管理、内容创作和回忆展示流程：用户可以在统一图库中整理照片与视频，生成照片描述和回忆文案，制作电子回忆书，并将照片剪辑成视频。应用也提供 AI 助手，帮助用户根据影像内容寻找素材、撰写故事或生成配文。承担的工作（组长）\n作为项目组长，我负责整体功能规划、任务协调与核心模块推进，并参与跨端功能整合和问题排查。主要工作包括：\n- 统筹图库、回忆书、首页和视频剪辑等模块的整合。\n- 推进 Flutter 客户端与 Python 后端的接口联调。\n- 统一 DeepSeek AI 调用流程，完善照片识别、故事创作和回忆书配文链路。- 优化内容管理体验，补充照片、视频及回忆书的删除入口。\n- 排查素材上传、视频生成、AI 返回异常等问题，并改进错误提示与数据处理。\n技术架构\n- 客户端： Flutter / Dart，负责跨平台界面、图库浏览、回忆书编辑与阅读、AI 助手和视频剪辑交互。\n- 服务端： Python / FastAPI，提供图库、回忆书、故事、AI 和视频处理接口。\n- 数据与媒体： MongoDB 保存照片增强信息，文件系统保存照片、视频及相关元数据。\n- AI： DeepSeek API，负责照片视觉描述、对话、故事生成、回忆书配文和视频命名。\n- 媒体处理： FFmpeg 用于视频生成、剪辑和关键帧提取。\n最终成果\n完成 映迹 多模块整合，建立从素材导入、AI 理解到回忆内容创作与浏览的完整流程。用户可以使用统一图库管理素材、制作图文回忆书和剪辑视频；AI 调用链路也增加了图像格式处理、空结果检查和失败提示，便于定位问题并提高生成流程的稳定性。\n项目链接： https://github.com/zhspark/Super-Graphic-Document-Management-System",
      en: "Project Background\nYingji is a memory-organizing application built around personal photos and videos. It aims to convert image materials scattered across different devices into browsable, editable and shareable personal memories, covering scenarios such as galleries, memory books, story creation and video editing.\nProblems Solved\nThe project unifies workflows for photo management, content creation and memory presentation. Users can organize photos and videos in a centralized gallery, generate captions and memory narratives, make digital memory books, and edit footage into videos. An AI assistant is also provided to help users retrieve materials, compose stories and generate captions based on their media content.\nMy Contributions (Team Lead)\nAs the team lead, I was responsible for overall functional planning, task coordination and advancement of core modules. I also took part in cross-platform integration and troubleshooting. My main work includes:\n- Coordinating the integration of modules including galleries, memory books, home pages and video editing.\n- Implementing interface joint debugging between the Flutter client and the Python backend.\n- Standardizing the calling workflow of the DeepSeek API, and completing pipelines for photo recognition, story generation and memory book captioning.\n- Optimizing user experience for content management and adding deletion entries for photos, videos and memory books.\n- Troubleshooting issues in asset uploading, video generation and abnormal AI responses, and improving error prompts and data processing logic.\nTechnical Architecture\n- Client: Flutter / Dart. Implements cross-platform UI, gallery browsing, memory book editing and reading, AI assistant interaction and video editing.\n- Server: Python / FastAPI. Provides APIs for galleries, memory books, storytelling, AI services and video processing.\n- Data & Media: MongoDB stores enhanced metadata for images; the file system preserves original photos, videos and associated metadata.\n- AI: DeepSeek API. Supports visual description of images, conversation, story generation, captions for memory books and video naming.\n- Media Processing: FFmpeg for video rendering, editing and keyframe extraction.\nFinal Outcomes\nThe multi-module integration of Yingji has been completed, forming a full pipeline ranging from asset import and AI understanding to memory creation and preview. Users can manage materials in a unified gallery, create illustrated memory books and edit videos. The AI invocation pipeline has also been enhanced with image format conversion, empty result validation and failure notifications for easier debugging and higher stability.\nProject Link: https://github.com/zhspark/Super-Graphic-Document-Management-System",
    },
    tags: [
      { zh: "电子书生成", en: "E-bookGeneration" },
      { zh: "素材剪辑", en: "Media Editing" },
      { zh: "AI助手", en: "AI Assistant" },
    ],
    image: `${import.meta.env.BASE_URL}images/yingji.png`,
  },
  {
    id: "digital human",
    year: "2026",
    title: { zh: "=v=", en: "=v=" },
    summary: {
      zh: "=v= 数字人智能导航助手",
      en: "Digital Human Intelligent Navigation",
    },
    description: {
      zh: "=v= 是一款围绕移动端出行与伴随式交互打造的数字人智能导航应用。项目希望把传统地图工具的定位、搜索和路线规划能力，转化为更具温度的拟人化出行体验，涵盖数字人状态互动、语音问答、目的地检索、地图选点与实时路径规划等场景。解决的问题项目整合了智能对话、地理定位与地图导航流程：用户可以在统一界面中通过按住说话或快捷指令询问当前位置、实时天气与周边景点，也可以直接搜索目的地或在地图上点击/拖拽微调终点，获取驾车路线、里程与预计耗时。应用同时打通了 Web 端与 Android 原生端的语音和定位能力，降低移动端出行操作成本。承担的工作（组长）作为项目组长，我负责整体功能规划、架构精简与核心模块推进，并主导跨端能力整合与联调排查。主要工作包括：（1）统筹数字人交互首页、高德地图导航页、个人设置抽屉及服务端 API 模块的整合。（2）推进 Next.js 全栈应用与 Capacitor Android 原生工程的联调，封装跨端定位与自定义原生语音识别插件 NativeSpeechPlugin。（3）主导地图服务迁移，将底图、地点检索、逆地理编码、实时天气与驾车路径规划统一接入高德地图接口，并实现 WGS-84 到 GCJ-02 坐标纠偏。（4）接入并完善 DeepSeek API 问答链路，结合用户性格设定、实时位置与天气上下文生成中英文出行回复。（5）清理冗余模板代码与无用依赖，修复 Android 11+ 语音服务可见性声明，完善麦克风、定位与 API 配置异常提示。技术架构（1）客户端与前端：Next.js 16（App Router）+ React 19 + TypeScript + Tailwind CSS v4，负责数字人动画状态、主题切换、语音交互及地图界面展示。（2）跨端移动壳：Capacitor 7（Android），集成 @capacitor/geolocation 定位插件与 Java 编写的 NativeSpeechPlugin 原生语音识别插件。（3）地图与地理服务：Leaflet + 高德地图矢量瓦片与高德 Web 服务 REST API（POI 搜索、逆地理编码、实时天气、周边检索、驾车路径规划），并内置 WGS-84 转 GCJ-02 纠偏算法。（4）服务端接口：Next.js Route Handlers（/api/assistant、/api/places、/api/route），统一托管高德与大模型密钥并完成数据聚合与兜底处理。（5）AI：DeepSeek API（deepseek-chat），负责结合位置与天气上下文进行出行问答与伴随对话。最终成果完成 =v= 多端多模块整合与工程瘦身，建立从语音/文字输入、高德位置服务感知、DeepSeek 理解回复到地图选点与路线绘制的完整闭环。应用可在 Web 浏览器与 Android 端顺畅运行；在语音权限、网络异常、定位缺失及接口未配置等场景下均具备明确提示与兜底策略，提升了整体定位排查效率与使用稳定性。项目链接：https://github.com/zhspark/Digital-Human-Navigation-Assistant",
      en: "=v= is a digital human intelligent navigation application built around mobile travel and companion-style interaction. The project aims to transform the positioning, search, and route-planning capabilities of traditional map tools into a warmer, more anthropomorphic travel experience, covering scenarios such as digital human state interaction, voice Q&A, destination search, map point selection, and real-time route planning. The problem it solves: the project integrates intelligent dialogue, geolocation, and map navigation workflows; users can use push-to-talk or quick commands in a unified interface to ask about their current location, real-time weather, and nearby attractions, or directly search for a destination or click/drag on the map to fine-tune the endpoint and obtain driving routes, mileage, and estimated time of arrival. The application also connects voice and geolocation capabilities across the Web and Android native sides, reducing the operational cost of mobile travel. Roles and responsibilities (Team Lead): as the project leader, I was responsible for overall functional planning, architecture streamlining, and advancing core modules, and I led cross-platform capability integration and joint debugging/troubleshooting. Main work included: (1) coordinating the integration of the digital human interaction homepage, AMap navigation page, personal settings drawer, and server-side API modules; (2) advancing joint debugging between the Next.js full-stack application and the Capacitor Android native project, and encapsulating cross-platform geolocation and the custom native speech recognition plugin NativeSpeechPlugin; (3) leading the migration of map services, unifying the integration of basemap, place search, reverse geocoding, real-time weather, and driving route planning into AMap interfaces, and implementing WGS-84 to GCJ-02 coordinate correction; (4) integrating and improving the DeepSeek API Q&A pipeline, generating Chinese and English travel responses based on user personality settings, real-time location, and weather context; (5) cleaning up redundant template code and unused dependencies, fixing the Android 11+ speech service visibility declaration, and improving error prompts for microphone, location, and API configuration anomalies. Technical architecture: (1) client and frontend: Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4, responsible for digital human animation states, theme switching, voice interaction, and map interface display; (2) cross-platform mobile shell: Capacitor 7 (Android), integrating the @capacitor/geolocation plugin and the Java-written NativeSpeechPlugin native speech recognition plugin; (3) map and geospatial services: Leaflet + AMap vector tiles and AMap Web Service REST API (POI search, reverse geocoding, real-time weather, nearby search, driving route planning), with a built-in WGS-84 to GCJ-02 coordinate correction algorithm; (4) server-side APIs: Next.js Route Handlers (/api/assistant, /api/places, /api/route), centrally hosting AMap and large-model keys and completing data aggregation and fallback handling; (5) AI: DeepSeek API (deepseek-chat), responsible for travel Q&A and companion dialogue using location and weather context. Final results: completed =v= multi-platform, multi-module integration and engineering slimming, and established a complete loop from voice/text input, AMap location service perception, DeepSeek understanding and response, to map point selection and route drawing. The application runs smoothly in Web browsers and on Android; in scenarios such as voice permissions, network anomalies, missing location, and unconfigured APIs, it provides clear prompts and fallback strategies, improving overall location troubleshooting efficiency and usage stability. Project link: https://github.com/zhspark/Digital-Human-Navigation-Assistant",
    },
    tags: [
      { zh: "数字人导航", en: "Digital Human Navigation" },
      { zh: "跨端语音交互", en: "Cross-Platform Voice Interaction" },
      { zh: "智能出行助手", en: "Intelligent Travel Assistant" },
    ],
    image: `${import.meta.env.BASE_URL}images/copy123.jpg`,
   },

];
