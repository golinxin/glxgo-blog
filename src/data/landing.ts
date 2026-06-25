export const SITE_LAUNCH_DATE = '2026-04-26T22:00:00';

export const NAV_ITEMS = [
  { label: '主页', href: '#hero' },
  { label: '简介', href: '#about' },
  { label: '时间线', href: '#timeline' },
  { label: '技能', href: '#projects' },
  { label: '运行时间', href: '#counter' },
  { label: '联系我', href: '#contact' },
];

export const ABOUT = {
  title: '关于我',
  subtitle: '一个热爱数码与生活的学生',
  bio: `嘿～我是凌星（苟林鑫），请多指教！
我是一名热爱生活、痴迷数码的男生，涉足手机、电脑、摄影、AI 等多个领域，广泛涉猎且小有研究，喜欢挖掘各类新鲜科技🥰
当然啦，努力提升自己、认真搞钱也绝对是我的头号爱好😁
我兴趣多元，愿意去尝试各种新鲜事物，向来随心而行，主打敢想敢做、勇敢行动，永远保持热爱与好奇心，奔赴每一份喜欢✌️`,
  tags: ['旅游', '摄影', '学习', '数码', '代码','自媒体'],
  birthday: '2005-10-11',
  location: '江西南昌',
  hobbies: '拍照、吃饭、睡觉😴',
};

export const GALLERY_IMAGES = [
  { src: '/images/gallery/photo-1.jpg', alt: '1', caption: '讲台讲课' },
  { src: '/images/gallery/photo-2.jpg', alt: '照片2', caption: '和对象在滕王阁' },
  { src: '/images/gallery/photo-3.jpg', alt: '照片3', caption: '依旧在讲课' },
  { src: '/images/gallery/photo-4.jpg', alt: '照片4', caption: '和妈妈在成年礼' },
  { src: '/images/gallery/photo-5.jpg', alt: '照片5', caption: '我怎么这么热爱讲课' },
  { src: '/images/gallery/photo-6.jpg', alt: '照片6', caption: '百日誓师大会' },
];

export const PHOTOGRAPHY_IMAGES = [
  { src: '/images/photography/photo-1.jpg', alt: '作品1', caption: '绳金塔' },
  { src: '/images/photography/photo-2.jpg', alt: '作品2', caption: '艾溪湖落日' },
  { src: '/images/photography/photo-3.jpg', alt: '作品3', caption: '第一次拍剪影' },
  { src: '/images/photography/photo-4.jpg', alt: '作品4', caption: '落日' },
  { src: '/images/photography/photo-5.jpg', alt: '作品5', caption: '还是落日' },
  { src: '/images/photography/photo-6.jpg', alt: '作品6', caption: '这个其实是早上的太阳' },
];

export const TIMELINE = [
  {
    date: '2005-10-11',
    title: '我来到这个世界',
    description: '谁也不会想到凌星以后会开始怎样的精彩人生之旅',
  },
  {
    date: '2021-07-02',
    title: '考到兴国中学',
    description: '迎来了人生中第一个重要的转折点，进入了一个全新的学习环境，结识了很多优秀的同学和老师！',
  },
  {
    date: '2023-05-01',
    title: '第一次维修手机',
    description: '怎么也想不到当时哪来的勇气和能力，居然敢自己动手修手机，从此对数码设备兴趣更加浓厚了！',
  },
  {
    date: '2024-11-27',
    title: '第一次接触相机',
    description: '本来只是想简单记录校园生活，没想到陷入摄影的魅力无法自拔，开始了我的摄影之路！',
  },
  {
    date: '2025-07-23',
    title: '考到江西师范大学',
    description: '还记得公布录取结果那几天，每个十分钟就刷新一次录取页面。曾经从来不敢想能考上师大，自己的人生又迈上了一个新的台阶！',
  },
  {
    date: '2025-12-25',
    title: '接触AIGC',
    description: '第一次接触AIGC，感受到了人工智能的强大与魅力，开始尝试使用AI工具辅助学习和创作，开启了我的AI探索之旅！',
  },
  {
    date: '2026-04-26',
    title: '第一个网站上线',
    description: '终于成功搭建了自己的第一个个人博客，开始记录学习与生活的点滴，开启了我的博客之旅！',
  },
];

export const SKILLS = [
  {
    title: '摄影',
    description: '热爱用镜头捕捉生活中的美好瞬间，从校园风景到城市人文，每一次快门都是对世界的独特解读。',
    tags: ['风光', '人像', '街拍'],
    link: '/photography',
    icon: 'camera',
  },
  {
    title: '自媒体',
    description: '在B站分享数码评测、摄影技巧和日常vlog，用视频记录和传递对科技与生活的热爱。',
    tags: ['B站', '数码评测', '视频创作'],
    link: 'https://space.bilibili.com/694651106?spm_id_from=333.1007.0.0',
    icon: 'media',
  },
  {
    title: '软件',
    description: '掌握多种开发工具与技术栈，从网站搭建到应用开发，喜欢用代码把想法变成现实。',
    tags: ['Web开发', 'Python', 'Node.js'],
    link: '/projects',
    icon: 'code',
  },
];

// Giscus 留言板配置 — 去 https://giscus.app 填入 golinxin/glxgo-blog 获取真实 ID
export const GISCUS_CONFIG = {
  repo: 'golinxin/glxgo-blog',
  repoId: 'R_kgDOSNWMgg',
  category: 'General',
  categoryId: 'DIC_kwDOSNWMgs4C7wgE',
};

export const CONTACT = {
  title: '欢迎联系我',
  subtitle: '有想法或建议？欢迎随时找我聊天',
  email: '246907434@qq.com',
  links: [
    { platform: 'GitHub', url: 'https://github.com/golinxin', icon: 'github' },
    { platform: 'Email', url: '#copy-email', icon: 'email' },
    { platform: '哔哩哔哩', url: 'https://space.bilibili.com/694651106?spm_id_from=333.1007.0.0', icon: 'bilibili' },
  ],
};
