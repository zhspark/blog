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

];
