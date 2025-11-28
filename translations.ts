import { Language } from './types';

export const translations = {
  en: {
    appTitle: "StashBuster Idea Gen",
    step1: "1. Inventory",
    step2: "2. Ideas",
    step3: "3. Visualize",
    footerDisclaimer: "Images are AI-generated for inspiration only. Use the keywords to find real patterns.",
    footerPoweredBy: "Powered by Gemini 2.5 Flash",
    
    // YarnInput
    yarnInputTitle: "What's in your stash?",
    yarnInputSubtitle: "We'll suggest projects and visualize them using your yarn.",
    addYarn: "Add Yarn",
    analyzePhoto: "Scan from Photo",
    analyzing: "Analyzing Yarn...",
    uploadTooltip: "Upload a photo to detect yarn type",
    colorLabel: "Color",
    colorPlaceholder: "e.g., Sage Green, Mustard",
    materialLabel: "Material",
    materialPlaceholder: "e.g., Cotton, Wool, Acrylic",
    weightLabel: "Weight / Thickness",
    quantityLabel: "Quantity",
    quantityPlaceholder: "e.g., 2 skeins, approx 150g",
    addToStash: "Add to Stash",
    yourInventory: "Your Inventory",
    emptyInventory: "No yarn added yet.",
    findPatterns: "Inspire Me",
    thinking: "Brainstorming...",
    cancel: "Cancel",
    preferencesLabel: "Any specific ideas? (Optional)",
    preferencesPlaceholder: "e.g., I want to make a bucket hat, or something for a baby...",
    
    // ProjectList
    backToStash: "Edit Inventory",
    recommended: "Recommended Projects",
    getPattern: "See Visualization",
    whyItWorks: "Why this fits",
    usesYarn: (count: number) => `Uses ${count} yarn${count > 1 ? 's' : ''}`,
    difficulty: {
      Easy: 'Easy',
      Intermediate: 'Intermediate',
      Advanced: 'Advanced'
    },
    
    // PatternDisplay
    backToSuggestions: "Back to Ideas",
    generatingImage: "Generating product visualization...",
    visualPreview: "Product Preview",
    openInGoogle: "Google Images",
    openInXiaohongshu: "Search on Xiaohongshu",
    searchQuery: "Keyword for manual search:",
    noResults: "Could not generate image.",
    tips: "Pro Tip: Use the keywords above to find the exact pattern on Google or Pinterest.",

    // Weights
    weights: [
      "Lace / Thread (Very Thin)",
      "Super Fine / Sock",
      "Fine / Sport",
      "Light / DK",
      "Medium (Worsted / Aran)",
      "Bulky / Chunky",
      "Super Bulky"
    ]
  },
  zh: {
    appTitle: "毛线库存·灵感生成器",
    step1: "1. 录入库存",
    step2: "2. 灵感方案",
    step3: "3. 效果预览",
    footerDisclaimer: "图片由 AI 生成仅供灵感参考，非真实图解成品图。",
    footerPoweredBy: "由 Gemini 2.5 Flash 提供技术支持",

    // YarnInput
    yarnInputTitle: "手头有哪些线？",
    yarnInputSubtitle: "我们将为你构思钩织项目，并生成成品预览图。",
    addYarn: "添加毛线",
    analyzePhoto: "拍照识别",
    analyzing: "正在分析图片...",
    uploadTooltip: "上传照片自动识别材质和粗细",
    colorLabel: "颜色",
    colorPlaceholder: "例如：抹茶绿，姜黄",
    materialLabel: "材质",
    materialPlaceholder: "例如：牛奶棉，亚麻，马海毛",
    weightLabel: "粗细 / 规格",
    quantityLabel: "数量",
    quantityPlaceholder: "例如：2团，半斤左右",
    addToStash: "存入库存",
    yourInventory: "当前库存",
    emptyInventory: "还没有添加毛线",
    findPatterns: "寻找灵感",
    thinking: "正在构思方案...",
    cancel: "取消",
    preferencesLabel: "你有什么想做的吗？(选填)",
    preferencesPlaceholder: "例如：我想钩个帽子，或者送给男朋友的礼物...",

    // ProjectList
    backToStash: "修改库存",
    recommended: "为你推荐的织物方向",
    getPattern: "查看成品效果",
    whyItWorks: "推荐理由",
    usesYarn: (count: number) => `消耗库存中 ${count} 种线材`,
    difficulty: {
      Easy: '简单',
      Intermediate: '中等',
      Advanced: '困难'
    },

    // PatternDisplay
    backToSuggestions: "返回灵感列表",
    generatingImage: "正在生成成品效果图...",
    visualPreview: "成品效果预览",
    openInGoogle: "Google 搜图解",
    openInXiaohongshu: "去小红书搜图解",
    searchQuery: "搜索关键词（可复制用于搜索）：",
    noResults: "无法生成图片。",
    tips: "提示：这是一张 AI 基于你的线材生成的“想象图”。如果喜欢这个款式，请复制上方的关键词去小红书或 Google 搜索图解。",

    // Weights
    weights: [
      "Lace / 蕾丝线 (极细)",
      "Super Fine / 袜子线 (超细)",
      "Fine / 运动线 (细)",
      "Light / DK (中细)",
      "Medium / 牛奶棉 (中粗)",
      "Bulky / 棒针线 (粗)",
      "Super Bulky / 灌芯棉 (超粗)"
    ]
  }
};