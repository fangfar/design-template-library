const colorRoles = ["paper", "surface", "ink", "muted", "line", "accent", "onAccent", "selected", "selectedInk", "focus"];
const palette = values => Object.fromEntries(colorRoles.map((role, index) => [role, values[index]]));

window.STYLE_LIBRARY = [
  {
    id: "editorial", name: "编辑排版", english: "Editorial", family: "type",
    summary: "衬线大标题、窄行正文和细分隔线，靠文字比例建立阅读顺序。",
    font: "标题 Georgia／宋体，正文系统无衬线。正文 16px、行高 1.75，标题 42px。",
    space: "以 4px 为基准。正文段间 16px，左右栏间 32px，章节间 40px。",
    treatment: "按钮用实墨与细框，输入框留底线；列表和导航靠分隔线及下划线，卡片以纸面与页眉区分层级。",
    source: ["Stripe Press 的出版物编排", "https://stripe.press/"],
    light: ["#F9F3E7","#FFF9EF","#392B26","#6C564C","#BAA79A","#7C352B","#FFFFFF","#F0DFCA","#5F291F","#7C352B"],
    dark: ["#211A17","#2D231F","#F4E6D8","#C4AA9B","#876D5F","#F3AE94","#362018","#4D352A","#FFE0CD","#F3AE94"]
  },
  {
    id: "swiss", name: "瑞士网格", english: "Swiss Grid", family: "type",
    summary: "以共同列线和不对称分栏组织内容，少量红色定位重点。",
    font: "Arial／系统无衬线。标题 44px、粗体，正文 16px、行高 1.50，数字等宽排列。",
    space: "采用 8px 网格，标准间隔 16px，跨栏留出 24px，区块内容共享左基线。",
    treatment: "按钮、表单用直角和单线；列表列线对齐，导航用粗下划线，卡片选中时只加一条侧标。",
    source: ["瑞士国家图书馆 · 国际主义排版", "https://www.nb.admin.ch/en/the-international-style-1950-1970"],
    light: ["#F1F0EB","#FFFFFF","#171717","#5B5954","#8E8B85","#AD241D","#FFFFFF","#F8DFDA","#821914","#AD241D"],
    dark: ["#171717","#232323","#F8F5ED","#B9B5AA","#6D6A62","#FF9C90","#391411","#4C2723","#FFD1CB","#FF9C90"]
  },
  {
    id: "brutal", name: "新野兽派", english: "Neo-Brutalism", family: "structure",
    summary: "粗轮廓、错位硬阴影和高对比平面色块，让可操作区域一眼可辨。",
    font: "系统无衬线粗体标题 48px，正文 16px、行高 1.50，标签用中粗字重。",
    space: "8px 步进，组件内边距 12–16px，块间 20px。额外留出硬阴影的落点。",
    treatment: "按钮和卡片有硬边落影，选中时位移并收起阴影。输入、列表和导航用连续粗线，禁用仍保留轮廓。",
    source: ["StyleKit · 新野兽派案例", "https://www.stylekit.top/zh/styles/neo-brutalist"],
    light: ["#FFF0C9","#FFF9E8","#211B19","#5E4B44","#211B19","#F78764","#241510","#FAD570","#422600","#772A17"],
    dark: ["#211B1A","#302623","#FFF1D8","#DBC3A9","#AC8974","#FFA888","#321910","#60462A","#FFF0BE","#FFD587"]
  },
  {
    id: "bento", name: "便当盒网格", english: "Bento Grid", family: "structure",
    summary: "几个不同跨度的实体面板拼出优先级，各模块共享间距与圆角。",
    font: "系统无衬线。标题 38px，正文 16px、行高 1.55；统计数字使用等宽数字。",
    space: "使用 8 / 16 / 24 / 32px。主区跨两列，面板内边距 20–24px，窄屏改按优先级顺序排。",
    treatment: "操作可平铺在模块内，导航是短胶囊；列表用面板小分隔，卡片用跨栏、圆角和边框表现结构。",
    source: ["Bento Grids 案例集", "https://bentogrids.com/"],
    light: ["#EAEFF4","#FFFFFF","#1B2A42","#515E70","#97A6B8","#2D529A","#FFFFFF","#DDE8FA","#1D3D79","#2D529A"],
    dark: ["#141C2B","#202C42","#E9F0FF","#B6C4DC","#657591","#A8C7FF","#132451","#30496E","#E8F0FF","#A8C7FF"]
  },
  {
    id: "utility", name: "紧凑实用", english: "Utility Neutral", family: "structure",
    summary: "连续分隔线、高密度行和精确数字列，强调扫描与任务效率。",
    font: "系统无衬线。标题 32px，界面文字 15px；对齐数字，避免数字变化令列宽跳动。",
    space: "4px 基准，8px 行内、12px 行间、20px 区块。控件触控高度仍保持至少 44px。",
    treatment: "按钮和输入采用短圆角薄边框，导航有细侧标；列表平铺，只有可切换的卡片才显示选中底色。",
    source: ["IBM Carbon · 字级系统", "https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview"],
    light: ["#F0F2F2","#FFFFFF","#1D2A2B","#4E6264","#909E9E","#285B56","#FFFFFF","#DCEBE7","#204C47","#285B56"],
    dark: ["#182023","#242E31","#EAF2F2","#B4C7C6","#6B8384","#9CDFD4","#14312F","#304B48","#D0FFF6","#9CDFD4"]
  },
  {
    id: "terminal", name: "终端界面", english: "Terminal", family: "structure",
    summary: "等宽字与连续记录构成操作界面，用状态符号补足颜色辨识。",
    font: "Consolas／系统等宽用于界面数据，中文以可用的系统字体回退。标题 34px、正文 15px。",
    space: "8px 基准，行间 8px、块间 24px。字符和列对齐，面板优先采用连续边界。",
    treatment: "主动作、输入和导航保持直角；以行首标记及反显标出选中。卡片有细框，禁用项有明确状态字。",
    source: ["K9s · 终端界面案例", "https://github.com/derailed/k9s"],
    light: ["#F0F4E9","#FAFCF3","#243526","#50634E","#84957C","#28653D","#FFFFFF","#D8ECD6","#184523","#28653D"],
    dark: ["#111914","#1B2820","#E7F3E6","#AEC3AC","#5F785F","#A0E3AA","#122A19","#2F4F36","#D8F6D9","#B3F9BF"]
  },
  {
    id: "notebook", name: "静读", english: "Quiet Reading", family: "type",
    summary: "细线索引与宽松正文行距，面板和控件保持安静。",
    font: "Georgia／宋体小标题，系统无衬线正文 16px、行高 1.8。辅助说明用 14px。",
    space: "4px 基准，阅读区段间 20px，区块间 32px。索引紧凑，正文段落更疏。",
    treatment: "按钮轻量描边、表单保留底线；索引有选中侧标，列表和卡片靠留白与短分隔线分组。",
    source: ["Mobbin · 笔记详情案例", "https://mobbin.com/explore/mobile/screens/note-detail"],
    light: ["#F4F0F4","#FFFCFF","#302834","#64566A","#A392A8","#694980","#FFFFFF","#EADFF1","#503368","#694980"],
    dark: ["#211B25","#2D2532","#F4EAF7","#CCAFCF","#846D8C","#E0B9F7","#331B40","#4B3755","#F6DFFF","#E0B9F7"]
  },
  {
    id: "gallery", name: "画廊极简", english: "Gallery Minimal", family: "structure",
    summary: "大幅可浏览区域搭配轻量控制，内容尺寸决定页面骨架。",
    font: "系统无衬线，标题 36px、中粗；条目标签 15px、正文 16px、行高 1.55。",
    space: "间距以 8px 步进。缩略图之间 16px，外框留 24px，标题与局部说明紧贴。",
    treatment: "按钮只在必要位置实填；导航用细下划线，列表标签留在其对象旁。卡片用细描边表示选中。",
    source: ["Mobbin · 移动图库案例", "https://mobbin.com/explore/mobile/ui-elements/gallery"],
    light: ["#F4F3F0","#FFFFFF","#232221","#5D5853","#A49D95","#604637","#FFFFFF","#F0E5DA","#463024","#604637"],
    dark: ["#1C1A19","#282524","#F5EDE5","#C6B8AA","#7D7067","#F2C7A6","#382214","#4F3B2F","#FFE4CC","#F2C7A6"]
  },
  {
    id: "glass", name: "雾面玻璃", english: "Frosted Glass", family: "material",
    summary: "浮在底图上的半透明表面提供深度，正文依然落在稳定的可读平面。",
    font: "系统无衬线，标题 36px，正文 16px、行高 1.55，控件文字增加字重。",
    space: "以 8px 步进，浮层内边距 24px，分组间 24px。避免多个透明层叠贴。",
    treatment: "导航与卡片可用单层雾面；输入和主按钮用实色确保阅读，选中态通过清晰细边与背景共同区分。",
    source: ["Microsoft Fluent · Acrylic", "https://learn.microsoft.com/en-us/windows/apps/design/style/acrylic"],
    light: ["#DCE8EF","#F5FBFF","#1D3041","#4D6374","#899FAE","#295A78","#FFFFFF","#D4E8F5","#214968","#295A78"],
    dark: ["#162235","#24354B","#F0F7FF","#B7CADB","#71899F","#A8DCF4","#153145","#37556F","#E3F7FF","#A8DCF4"]
  },
  {
    id: "product", name: "精密无衬线", english: "Precise Sans", family: "type",
    summary: "紧凑粗体字级、明确动作和成熟的线性表单，强调操作路径。",
    font: "系统无衬线 42 / 24 / 16 / 14px，正文行高 1.5。按钮使用中等字重。",
    space: "4px 基准，控件间隔 8 / 12px，内容间 24 / 32px。宽页面保留干净的主区边界。",
    treatment: "主按钮实填、次按钮描边；输入框有完整边界，导航用选中底色，卡片结构遵循主次关系。",
    source: ["USWDS · Button 交互规范", "https://designsystem.digital.gov/components/buttons/"],
    light: ["#F2F2F9","#FFFFFF","#24233A","#53536D","#9695AE","#494181","#FFFFFF","#E5E3F7","#342B63","#494181"],
    dark: ["#1D1C2D","#28273D","#F0EEFF","#C1BEDD","#797597","#C6BAFC","#271B51","#49436B","#F1EBFF","#C6BAFC"]
  }
].map(({ light, dark, ...style }) => ({ ...style, palette: { light: palette(light), dark: palette(dark) } }));
