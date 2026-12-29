// Replace concept entries with confirmed project information.
// cover: { type: 'image' | 'video', src: '/media/cover.jpg', poster: '...' }
// media: [{ type: 'image' | 'video', src: '/media/project.mp4', caption: '...' }]
// For a real project: status: 'published', role: '...', tools: ['...'],
// year: '...', process: '个人职责、关键选择、制作过程与交付结果'.
export const projects = [
  { id: 'form-flow', category: 'ae', title: 'Form & Flow', subtitle: '形随律动', type: 'Motion exploration', art: 'type', color: '#e95830', span: 5, description: '以字体作为运动的主角。让字形在旋转、切分与重组中找到节奏，探索平面构成如何成为动态语言。', focus: '字体动态 / 视觉节奏', medium: 'AE 动态设计概念' },
  { id: 'soft-matter', category: '3d', title: 'Soft Matter', subtitle: '柔软的秩序', type: 'Material study', art: 'knot', color: '#a7b4a6', span: 7, description: '一条连续的曲线，在柔软与坚硬之间。通过金属材质、柔光与缓慢旋转，观察同一个形体在不同角度下的变化。可拖动画面旋转观察。', focus: '形态探索 / 金属材质', medium: '实时 WebGL 三维示意' },
  { id: 'elsewhere', category: 'ai', title: 'Somewhere Else', subtitle: '在别处', type: 'Imagined landscape', art: 'landscape', color: '#c89289', span: 4, description: '如果日落可以停留，地平线之外会是什么？以漂浮的天体、安静的山脊与暖色薄雾，建立一个介于真实与想象之间的场景。当前封面为程序绘制的 AI 场景方向示意，非已生成的 AI 成片。', focus: '超现实场景 / 氛围叙事', medium: 'AI 影像概念方向' },
  { id: 'echo', category: 'ae', title: 'Echoes', subtitle: '回声练习', type: 'Rhythm experiment', art: 'echo', color: '#25275f', span: 3, description: '从一条线到一片共振。重复的圆环在不同的时间相位里展开，像声音在空间中留下的轨迹。悬停可以预览节奏变化。', focus: '图形动画 / 循环节奏', medium: 'AE 动态设计概念' },
  { id: 'open-doors', category: 'ai', title: 'An Open Question', subtitle: '另一种可能', type: 'Visual fiction', art: 'door', color: '#75aaaf', span: 5, description: '在空旷的蓝色空间里，一扇门通向另一片天空。以光线、尺度和不可能的建筑关系，寻找一个简单而开放的视觉故事。当前封面为程序绘制的 AI 创作方向示意。', focus: '空间想象 / 概念叙事', medium: 'AI 影像概念方向' },
  { id: 'balance', category: '3d', title: 'A Study in Balance', subtitle: '平衡之间', type: 'Shape & space', art: 'sculpture', color: '#d9cbbb', span: 12, description: '将圆环、球体和方块放进同一个空间，用重力与留白建立微妙的平衡。几何形体并不复杂，关系让它们变得有趣。可拖动画面旋转观察。', focus: '空间构成 / 几何雕塑', medium: '实时 WebGL 三维示意' },
].map(project => ({ status: 'placeholder', role: '', tools: [], year: '', process: '', media: [], ...project }));
export const categories = { ae: 'AE / 动态设计', ai: 'AI / 影像探索', '3d': '3D / 三维视觉' };
