    const mobileEdition = document.body.classList.contains('v11-mobile');
    const AERA_DIR = 'assets/';

    const ITEMS = {
      // 01 影视与 AIGC（100% 真实影片海报与剧照，绝无游戏画面）
      films: [
        {
          id: 'f-aigc',
          name: 'AIGC',
          short: '用导演级镜头语言做 AIGC 影像创作，涵盖《没用的东西》《低头魔》《西西山山游昆明》《逍遥仙》官方第 3 版 MV 共创、《云南十八怪》《七侠归位》等。',
          mediaType: 'cover',
          cover: 'generated_posters/real_aigc_wall.jpg',
          gallery: [
            { src: 'generated_posters/real_aigc_1.jpg', cap: '《西西山山游昆明》AIGC 文旅短片' },
            { src: 'generated_posters/real_aigc_2.jpg', cap: '筷子兄弟《逍遥仙》官方第 3 版 MV AIGC 共创' },
            { src: 'generated_posters/real_aigc_3.jpg', cap: '《云南十八怪》AIGC 原创视觉短片' },
            { src: 'generated_posters/real_aigc_4.jpg', cap: '《低头魔》AIGC 创意短片' }
          ],
          watchLinks: [
            { title: '《没用的东西》AIGC 短片（04:11）', url: 'https://mdl.ink/ITmqh0' },
            { title: '《低头魔》AIGC 创意短片（04:53）', url: 'https://mdl.ink/S77qO7' }
          ],
          accessType: 'contact',
          accessLabel: '联系影像合作',
          accessNote: '品牌概念片、原创剧集与文旅宣传。',
          detail: '飞得很核心重点业务之一。从美术圣经、角色三视图锁脸到导演级镜头调度与后期调色，已交付《没用的东西》《低头魔》《西西山山游昆明》《逍遥仙》官方第 3 版 MV 共创、《云南十八怪》《七侠归位》《本草奇缘》等作品，并储备《未观测之人》《火调技术处》等自持原创 IP。'
        },
        {
          id: 'f-traditional',
          name: '传统影视',
          short: '近二十年导演、编剧与制片班底，覆盖政企宣传片、品牌 TVC、微电影与院线参与履历，手握 8 项国家级与省部级荣誉。',
          mediaType: 'cover',
          posterGallery: true,
          cover: 'generated_posters/real_film_wall.jpg',
          gallery: [
            { src: 'generated_posters/award_fangsheng.jpg', label: '《放生》', cap: '《放生》金鸡手机电影计划最佳实验影片荣誉' },
            { src: 'generated_posters/award_shaju.jpg', label: '《杀局》', cap: '《杀局》全国电视金麒麟奖最佳影片、最佳摄影' },
            { src: 'generated_posters/award_dashan.jpg', label: '《大山小事》', cap: '《大山小事》公安部微电影大赛一等奖（18:11 · 可直看全片）' },
            { src: 'generated_posters/award_zhentu.jpg', label: '《针途》', cap: '《针途》系列 · 云南省公安厅三微大赛一等奖（29:50 · 可直看全片）' },
            { src: 'generated_posters/award_nuanyang.jpg', label: '《暖阳》', cap: '《暖阳》省级公益与主旋律微电影获奖作品（28:51 · 可直看全片）' },
            { src: 'generated_posters/award_pengci.jpg', label: '《时光机》', cap: '《时光机》（原《为爱“碰瓷”》）云南消防公益微电影（04:24 · 可直看全片）' },
            { src: 'generated_posters/award_elephant.jpg', label: '《我的宠物是大象》', cap: '《我的宠物是大象》（剪辑作品）院线电影海报' },
            { src: 'generated_posters/award_yuanshi.jpg', label: '《农民院士》', cap: '《农民院士》（编剧作品）主旋律院线电影海报' }
          ],
          watchLinks: [
            { title: '《大山小事》全片（18:11）', url: 'https://mdl.ink/MIdTR4' },
            { title: '《针途》全片（29:50）', url: 'https://mdl.ink/GgVTRy' },
            { title: '《暖阳》官方正式版（28:51）', url: 'https://mdl.ink/UlZN5Y' },
            { title: '《时光机》全片（04:24）', url: 'https://mdl.ink/Kg2N60' }
          ],
          accessType: 'contact',
          accessLabel: '联系影视制作合作',
          accessNote: '宣传片、微电影与品牌影像。',
          detail: '代表作包括《放生》（金鸡手机电影计划最佳实验影片荣誉）、《杀局》（全国电视金麒麟奖最佳影片/最佳摄影）、《大山小事》（公安部微电影大赛一等奖）、《针途》（云南省公安厅三微大赛一等奖）、《暖阳》《时光机》（原《为爱“碰瓷”》）、《我的宠物是大象》（剪辑作品）、《农民院士》（编剧作品）、《忘川客栈》等。'
        }
      ],

      // 02 自研平台（平台前置：ÆRA 橙境 / 望见云 / 毛事发生）
      platforms: [
        {
          id: 'p-aera',
          name: 'ÆRA（橙境）无限画布工作站',
          short: '面向影视导演与 AIGC 团队的无限节点画布与 48 项内置多轨剪辑工作站（官网 aereai.cn）。',
          mediaType: 'cover',
          cover: 'assets/hub_01.jpg',
          gallery: [
            { src: 'assets/hub_01.jpg', cap: '白色画布 · 明亮浅色创作模式' },
            { src: 'assets/hub_02.jpg', cap: '无限节点画布 · 深色全景工作流' },
            { src: 'assets/hub_03.jpg', cap: '内置全屏横屏多轨剪辑工作台' },
            { src: 'assets/hub_04.jpg', cap: '9:16 竖屏剧集布局与 LUT 调色' },
            { src: 'assets/hub_05.jpg', cap: '多模态 @图N 资产引用与批注' }
          ],
          accessType: 'link',
          accessLabel: '访问 ÆRA 官方网站（aereai.cn）',
          accessUrl: 'https://aereai.cn',
          accessNote: '已完成工信部备案（滇ICP备2026019176号-2），点击直达官网了解并预约内测。',
          detail: '将剧本拆解、多模态 AI 生成、分镜连线、版本审片与 48 项内置多轨非线性剪辑融于同一画布；高阶会员聚焦「剪辑可视化」与「自动剪辑」。'
        },
        {
          id: 'p-wangjianyun',
          name: '望见云（新版前台 · OPC 共创平台）',
          short: '「你的小事业，从这里启程」——聚合瓦猫 AI 视频设计大赛、灵感场 40 个故事种子、合作入驻与活动进度追踪。',
          mediaType: 'phone',
          phoneScreens: [
            'assets/hub_15.jpg',
            'assets/hub_16.jpg'
          ],
          gallery: [
            { src: 'assets/hub_15.jpg', cap: '01 发现页 · 瓦猫 AI 视频设计大赛招募' },
            { src: 'assets/hub_16.jpg', cap: '02 灵感场 · 40 个故事种子与创作案例' },
            { src: 'assets/hub_19.jpg', cap: '05 活动详情 · 赛程规则与报名入口' },
            { src: 'assets/hub_20.jpg', cap: '06 活动灵感 · 在地文化创作参考' },
            { src: 'assets/hub_21.jpg', cap: '07 合作与入驻 · 创作者与品牌通道' },
            { src: 'assets/hub_23.jpg', cap: '09 活动进度 · 投稿与评审追踪' },
            { src: 'assets/hub_17.jpg', cap: '03 我的 · 个人中心' },
            { src: 'assets/hub_18.jpg', cap: '04 客服 · 在线答疑支持' },
            { src: 'assets/hub_22.jpg', cap: '08 设置与合规' }
          ],
          accessType: 'qr',
          qrImg: 'generated_posters/qr_wjy_miniapp.jpg',
          accessLabel: '微信扫一扫进入「望见云」正式小程序',
          accessNote: '扫码直达望见云小程序发现页、灵感场 40 个故事种子与瓦猫 AI 视频设计大赛报名入口。',
          detail: '云南飞得很文化传媒有限公司旗下平台品牌，串联发现活动、灵感场 40 个故事种子、合作入驻、AI 实战培训与区域文化品牌共创赛事。'
        },
        {
          id: 'p-maoshi',
          name: '毛事发生 · 宠物上门照护平台',
          short: '昆明上门喂猫遛狗与全宠照护平台（微信小程序端 v1.8.0），用双向留痕「守护单」让入户透明可追溯。',
          mediaType: 'phone',
          phoneScreens: [
            'assets/hub_06.jpg',
            'assets/hub_07.jpg'
          ],
          gallery: [
            { src: 'assets/hub_06.jpg', cap: '手作绘本风竖屏主界面' },
            { src: 'assets/hub_07.jpg', cap: '双向留痕守护单总览' },
            { src: 'assets/hub_08.jpg', cap: '照护工作台与隐私边界' }
          ],
          accessType: 'qr',
          qrImg: 'generated_posters/qr_maoshi.png',
          accessLabel: '微信扫码体验《毛事发生》小程序（体验版 v1.8.0）',
          accessNote: '微信扫描右侧小程序码即可进入体验版；正式版上架后无缝衔接。',
          detail: '面向临时离家养宠人的昆明本地上门照护服务平台，配「经典邮局」「暖阳邮票」「蓝绿星球」三套手作绘本视觉。'
        },
        {
          id: 't-skills',
          isSkillSuite: true,
          name: '剧作工作台 & AI 创作 Skill 套件',
          short: '融入 20 年一线编剧方法论的本地剧作台 V2.13.5、中文去 AI 化改写引擎与影视资产交付册。',
          mediaType: 'cover',
          cover: 'generated_posters/poster_skills.jpg',
          skillModules: [
            {
              title: '剧本创作工作台 V2.13.5 / Skill V1.33.51',
              desc: '覆盖点子 → 梗概审核 → 十五拍结构 → 分场与连续分集写作。内置「连续分集知情链」（跨集回查人物所知、时间、身份与待回收悬念）、「出场压力」检查门与「剧本医生诊断」，原稿只读保护、修订稿独立交付。'
            },
            {
              title: '中文去 AI 化改写引擎',
              desc: '专门治 AI 文案的翻译腔、套话与空洞排比，把生硬文本改写成自然、克制、有分寸的人话，广泛用于剧本台词润色、品牌推文与公众号长文。'
            },
            {
              title: 'AI 影视资产交付册 Skill',
              desc: '从剧本和美术圣经出发，一步步协同完成角色三视图锁脸、场景概念、关键道具审定与多轮修订，归整为标准化 AI 影视资产交付包。'
            }
          ],
          accessType: 'contact',
          accessLabel: '支持影视团队部署示范与望见云 AIGC 实战课带教',
          accessNote: '已用于公司日常影视生产与实战培训课程示范，欢迎预约现场演示。',
          detail: '把二十年编剧与制片手艺沉淀为可复用的本地工作台与规则套件，与 ÆRA 可视化剪辑平台共同组成飞得很核心创作底座。'
        }
      ],

      // 03 小程序与轻应用（放平台后面：批改作业、作业闯关游戏、视频点单）
      miniapps: [
        {
          id: 't-pigai',
          playable: true,
          name: '批改统计小助手（极简新版）',
          short: '离线拍照初批选择题与判断题。',
          mediaType: 'mini-phone-live',
          sideTitle: '极简离线批改',
          sideNote: '手机本地批改',
          demoUrl: 'demos/pigai/index.html',
          highlights: [
            '识别和批改都在你的手机里完成，不接外部接口，也不会收集或上传学生信息',
            '五步完成初批与统计',
            '只批选择和判断，不认涂卡；识别后须对照原件校对，支持红笔批改卷导出'
          ],
          detail: '为一线教师设计的离线批改与统计工具。'
        },
        {
          id: 't-guaishou',
          playable: true,
          name: '怪兽课代表（作业闯关小程序）',
          short: '家长投喂资料、孩子闯关打怪复习作业，内置听写语境与手写判题交互，点开直接闯关。',
          mediaType: 'mini-phone-live',
          sideTitle: '作业打怪闯关',
          sideNote: '听写语境 · 手写判题 · 离线可玩',
          demoUrl: 'demos/guaishou/index.html',
          highlights: [
            '把枯燥的单元字词与错题复习变成打怪闯关，孩子愿意主动多刷两关',
            '支持听写语境与手写判题交互（V9 版），单文件离线即可运行',
          ],
          detail: '飞得很「学习支持轻应用」代表产品之一（配套还有《小菜刀错题整理器》），让家庭日常作业复习更轻松有趣。'
        },
        {
          id: 't-xianguo',
          name: '鲜果造物 · 视频点单轻应用',
          short: '顾客刷短视频点单、吧台连 58mm 热敏杯贴极速出单的茶饮双端 H5 轻应用。',
          mediaType: 'phone',
          phoneScreens: [
            'generated_posters/xianguo_real.jpg'
          ],
          gallery: [
            { src: 'generated_posters/xianguo_real.jpg', cap: '鲜果造物 · 竖屏短视频点单真实界面（滇橄榄气泡）' }
          ],
          accessType: 'contact',
          accessLabel: '预约门店演示',
          accessNote: '适用于茶饮、咖啡与景区轻餐饮门店。',
          detail: '面向新中式茶饮、咖啡与景区轻餐饮的双端点单轻应用，支持老客配方一键抄作业与吧台语音叫单。'
        }
      ],

      // 04 剧作台与 Skill 套件
      tools: [
        {
          id: 't-skills',
          isSkillSuite: true,
          name: '剧作工作台 & AI 创作 Skill 套件',
          short: '融入 20 年一线编剧方法论的本地剧作台 V2.13.5、中文去 AI 化改写引擎与影视资产交付册。',
          mediaType: 'cover',
          cover: 'generated_posters/poster_skills.jpg',
          skillModules: [
            {
              title: '剧本创作工作台 V2.13.5 / Skill V1.33.51',
              desc: '覆盖点子 → 梗概审核 → 十五拍结构 → 分场与连续分集写作。内置「连续分集知情链」（跨集回查人物所知、时间、身份与待回收悬念）、「出场压力」检查门与「剧本医生诊断」，原稿只读保护、修订稿独立交付。'
            },
            {
              title: '中文去 AI 化改写引擎',
              desc: '专门治 AI 文案的翻译腔、套话与空洞排比，把生硬文本改写成自然、克制、有分寸的人话，广泛用于剧本台词润色、品牌推文与公众号长文。'
            },
            {
              title: 'AI 影视资产交付册 Skill',
              desc: '从剧本和美术圣经出发，一步步协同完成角色三视图锁脸、场景概念、关键道具审定与多轮修订，归整为标准化 AI 影视资产交付包。'
            }
          ],
          accessType: 'contact',
          accessLabel: '支持影视团队部署示范与望见云实战课带教',
          accessNote: '已用于公司日常影视生产与实战培训课程示范，欢迎预约现场演示。',
          detail: '把二十年编剧与制片手艺沉淀为可复用的本地工作台与规则套件，经过几十轮真实剧本回测。'
        }
      ],

      // 05 互动游戏（春城搭子开放首段试玩切片）
      games: [
        {
          id: 'g-chuncheng',
          playable: true,
          mobileDirect: true,
          name: '春城搭子 / 念想春城（试玩版）',
          short: '手绘水彩风昆明老城文旅互动游戏，从红嘴鸥小铺出发。',
          mediaType: 'cover',
          cover: 'generated_posters/chuncheng_seagull.jpg',
          demoUrl: 'demos/chuncheng/index.html',
          highlights: [
            '漫步手绘昆明老城，探访红嘴鸥小铺',
            '沿街欣赏手绘街巷与春日风景',
          ],
          detail: '将昆明实景与奇幻手绘结合的文旅互动影游。走进红嘴鸥小铺，在春日树影里逛逛。'
        },
        {
          id: 'g-zhajidian',
          playable: true,
          name: '记忆里的炸鸡店',
          short: '手绘温情经营小游戏，切料、下锅、控火，听街坊语音点单。',
          mediaType: 'cover',
          cover: 'generated_posters/poster_zhajidian.jpg',
          demoUrl: 'demos/zhajidian/index.html',
          highlights: [
            '手机竖屏手绘档口，真实可点按切料、下锅、捞起与装袋出餐',
            '自带原声配乐与顾客语音点单，感受四分钟烟火日常与温柔反转',
          ],
          detail: '飞得很自研竖屏手绘经营叙事小游戏。在忙碌的炸鸡摊、照护孩子与现实账单的交错里，讲一个关于体谅与烟火气的真实故事。'
        },
        {
          id: 'g-chouqitai',
          playable: true,
          name: '出气擂台',
          short: '潮流讽刺漫画风手机解压连击互动，内置完整三关与夸张受击反馈，点开直接开打。',
          mediaType: 'contain',
          cover: 'demos/chouqitai/assets/hero_idle.png',
          demoUrl: 'demos/chouqitai/出气擂台_三关试玩版_20261008.html',
          highlights: [
            '三关递进挑战，包含手脚连击、夸张漫画表情与幽默收尾',
            '专为手机竖屏触控打造的轻解压互动，适合年轻品牌快闪定制',
          ],
          detail: '面向年轻群体的轻量化解压连击游戏，探索快节奏受击反馈与幽默收尾，可快速定制为品牌线下扫码互动 H5。'
        },
        {
          id: 'g-wamao',
          name: '瓦猫夜行（云南文化互动小游戏）',
          short: '以云南屋脊神兽瓦猫为主角的在地文化探索小游戏，手绘地图串联昆明老城夜巡与互动关卡。',
          mediaType: 'portrait',
          portraitSheets: [
            'assets/hub_11.jpg',
            'assets/hub_12.jpg'
          ],
          gallery: [
            { src: 'assets/hub_11.jpg', cap: '瓦猫夜行游戏主视觉' },
            { src: 'assets/hub_12.jpg', cap: '云南在地文化手绘探索地图' }
          ],
          accessType: 'contact',
          accessLabel: '正式版持续打磨中 · 欢迎商务与文旅定制咨询',
          accessNote: '以云南非遗瓦猫文化为灵感的互动小游戏。',
          detail: '以云南屋脊神兽瓦猫为起点打造的在地文化互动小游戏，带玩家沿着手绘云南地图展开夜行探索。'
        }
      ],

      // 06 自营内容账号（含张小黑 2026-12-07 新入库的 3 个公司账号与配图）
      accounts: [
        {
          id: 'a-chuangzuoju',
          name: '望见云·创作局（小红书）',
          short: '拿 AI 做传统文化新作品的小红书账号，按「作品首发 → 操作录屏 → 教程复盘」展示真实制作过程。',
          mediaType: 'portrait',
          portraitSheets: [
            'assets/hub_25.jpg',
            'assets/hub_24.jpg'
          ],
          gallery: [
            { src: 'assets/hub_25.jpg', cap: '瓦猫穆夏线描手机主题锁屏' },
            { src: 'assets/hub_24.jpg', cap: '望见云·创作局官方视觉头像' }
          ],
          accessType: 'search',
          accessLabel: '小红书搜索「望见云·创作局」',
          accessNote: '围绕真实传统文化题材产出瓦猫手机主题 5 件套、形制考据笔记与古画视觉奇观。',
          detail: '「望见云」品牌旗下传统文化 AI 创作小红书账号。账号简介：「拿 AI 做点和传统文化有关的新东西。短片、游戏画面，先做给你看；怎么做的，也会录下来。」'
        },
        {
          id: 'a-lingganchang',
          name: '望见云·灵感场（小红书）',
          short: '讲云南老招牌、老物件与非遗手艺来历的故事长卷账号，同步为望见云小程序灵感场供稿。',
          mediaType: 'portrait',
          portraitSheets: [
            'assets/hub_27.jpg',
            'assets/hub_28.jpg'
          ],
          gallery: [
            { src: 'assets/hub_27.jpg', cap: '《瓦猫见过世面》无分格纵向长卷漫画定稿首图' },
            { src: 'assets/hub_28.jpg', cap: '《瓦猫也想当龙子》纵向长卷漫画样张' },
            { src: 'assets/hub_26.jpg', cap: '望见云·灵感场官方视觉头像' }
          ],
          accessType: 'search',
          accessLabel: '小红书搜索「望见云·灵感场」',
          accessNote: '已完成《瓦猫见过世面》（7 张全卷）与《瓦猫也想当龙子》（6 张全卷）两部纵向长卷漫画。',
          detail: '通过严谨的器物形制考据与无分格纵向长卷漫画，把云南老招牌、老物件与手艺活讲出趣味与烟火气。'
        },
        {
          id: 'a-ruixiaoxi',
          name: '瑞小熙的工作室（公司数字人账号）',
          short: '电影影棚女导演数字人出镜的公司级 AI 实战与企业管理提效短视频号，专讲零代码落地工作流。',
          mediaType: 'cover',
          cover: 'assets/hub_29.jpg',
          gallery: [
            { src: 'assets/hub_29.jpg', cap: '瑞小熙数字人电影影棚出镜主视觉' }
          ],
          accessType: 'contact',
          accessLabel: '公司自研数字人 IP · 筹备上线中',
          accessNote: '聚焦「AI 专属小助理」与企业管理提效硬核实操，面向企业老板与团队负责人提供可照做的工作流示范。',
          detail: '采用电影级暗调影棚实景搭配高辨识度女导演数字人形象，针对企业真实管理与业务痛点，拆解照着点就能跑通的自动化工作流。'
        },
        {
          id: 'a-huazhuren',
          videoUrl: 'videos/huazhuren_top.mp4',
          videoLabel: '在线正片点播 · 55 秒竖屏爆款《新猫到家》',
          name: '花主任调解现场（置顶正片可点播）',
          short: '三花猫主持挥爪让猫开口辩论的宠物日常喜剧竖屏栏目，点开直接播放 55 秒置顶爆款正片。',
          mediaType: 'portrait',
          portraitSheets: [
            'assets/hub_13.jpg',
            'assets/hub_14.jpg'
          ],
          accessType: 'qr',
          qrImg: 'generated_posters/qr_huazhuren.png',
          accessLabel: '抖音扫码直达《花主任调解现场》主页',
          accessNote: '点击左侧播放器即可直接观看《新猫到家》正片，抖音扫右侧二维码看全部期数。',
          detail: '固定三花猫角色「花主任」坐镇猫耳拱门演播室，在主人与猫咪的喜剧交锋中自然传递养宠日常知识。'
        },
        {
          id: 'a-brand',
          name: '望见云（官方认证公众号）',
          short: '云南飞得很文化传媒有限公司蓝标认证公众号（关联视频号「望见云创作」），持续发布 AI 沙龙回顾、品牌企划与深度原创长文。',
          mediaType: 'phone',
          phoneScreens: [
            'generated_posters/wjy_official_account.jpg'
          ],
          gallery: [
            { src: 'generated_posters/wjy_official_account.jpg', cap: '望见云官方认证公众号主页（关联视频号：望见云创作）' },
            { src: 'generated_posters/opc_salon_head.jpg', cap: '精选推文 · 望见云首场线下 AI 沙龙回顾' },
            { src: 'generated_posters/opc_campus_head.jpg', cap: '精选推文 · 望见云高校交流活动纪实' }
          ],
          accessType: 'qr',
          qrImg: 'generated_posters/qr_wjy_mp.jpg',
          accessLabel: '微信扫码关注「望见云」官方公众号',
          accessNote: '已持续输出 14 篇深度原创长文，涵盖望见云线下 AI 沙龙回顾、高校交流与 AIGC 实战企划。',
          detail: '「望见云——文化创作活动平台。办创作大赛，免费报名，来者不拒；灵感场常备故事与素材。」蓝标认证主体为云南飞得很文化传媒有限公司，持续输出原创长文与线下沙龙纪实。'
        }
      ],

      // 07 培训课程（高校报告厅与线下沙龙满座实拍 + 瓦猫赛事）
      training: [
        {
          id: 'tr-opc',
          name: '望见云 AIGC 实战培训 & OPC 孵化营',
          short: '高校报告厅与线下沙龙场场满座——不讲空理论，小班准 1v1 带教，帮小老板、个人工作室与高校师生跑通真实 AI 业务。',
          mediaType: 'cover',
          cover: 'generated_posters/opc_hall.jpg',
          gallery: [
            { src: 'generated_posters/opc_hall.jpg', cap: '高校交流报告厅满座大场景实拍' },
            { src: 'generated_posters/opc_salon.jpg', cap: '望见云线下 AI 实战沙龙满座现场' },
            { src: 'generated_posters/opc_salon_head.jpg', cap: '望见云线下沙龙活动专题' },
            { src: 'generated_posters/opc_campus_head.jpg', cap: '高校进校路演与交流专题' }
          ],
          accessType: 'qr',
          qrImg: 'generated_posters/qr_business_wechat.png',
          accessLabel: '微信扫码咨询近期开班与企业内训定制',
          accessNote: '由公司核心导演、编剧与产品合伙人联合主讲，结合真实商业项目和 ÆRA / Skill 套件现场演练。',
          detail: '覆盖 AI 视觉内容生产、个人助手搭建、本地生活轻工具实战及企业降本增效定制内训，不堆概念，结课带走能直接用的成品与工作流。'
        },
        {
          id: 'tr-contest',
          name: '瓦猫 AI 创作大赛与品牌共创',
          short: '以云南非遗瓦猫为母题的 AI 创作赛事，微信扫码即可进入望见云小程序查看赛程与报名。',
          mediaType: 'phone',
          phoneScreens: [
            'assets/hub_15.jpg',
            'assets/hub_19.jpg'
          ],
          gallery: [
            { src: 'assets/hub_15.jpg', cap: '望见云发现页 · 瓦猫 AI 视频设计大赛' },
            { src: 'assets/hub_19.jpg', cap: '活动详情 · 赛程与免费报名入口' }
          ],
          accessType: 'qr',
          qrImg: 'generated_posters/qr_wjy_miniapp.jpg',
          accessLabel: '微信扫码进入望见云小程序报名参赛',
          accessNote: '微信扫码进入望见云小程序，查看赛程及报名。',
          detail: '将云南在地文化与 AI 创作赛事结合，帮文旅目的地与本土品牌收获高质量共创内容与年轻群体声量。'
        }
      ]
    };

    const AWARDS = [
      { work: '《大山小事》', award: '公安部微电影大赛一等奖（18:11）', img: 'generated_posters/award_dashan.jpg', thumb: 'generated_posters/fast/thumb_award_dashan.webp', playUrl: 'https://mdl.ink/MIdTR4', orient: 'wide' },
      { work: '《我的宠物是大象》', award: '剪辑作品 · 院线电影项目参与', img: 'generated_posters/award_elephant.jpg', orient: 'wide' },
      { work: '《放生》', award: '金鸡手机电影计划最佳实验影片荣誉', img: 'generated_posters/award_fangsheng.jpg', orient: 'portrait' },
      { work: '《针途》系列', award: '云南省公安厅三微大赛一等奖（29:50）', img: 'generated_posters/award_zhentu.jpg', thumb: 'generated_posters/fast/thumb_award_zhentu.webp', playUrl: 'https://mdl.ink/GgVTRy', orient: 'portrait' },
      { work: '《暖阳》', award: '省级公益与主旋律微电影获奖作品（28:51）', img: 'generated_posters/award_nuanyang.jpg', thumb: 'generated_posters/fast/thumb_award_nuanyang.webp', playUrl: 'https://mdl.ink/UlZN5Y', orient: 'portrait' },
      { work: '《杀局》', award: '全国电视金麒麟奖最佳影片、最佳摄影', img: 'generated_posters/award_shaju.jpg', thumb: 'generated_posters/fast/thumb_award_shaju.webp', orient: 'portrait' },
      { work: '《时光机》', award: '云南消防公益微电影（原名《为爱“碰瓷”》 · 04:24）', img: 'generated_posters/award_pengci.jpg', thumb: 'generated_posters/fast/thumb_award_pengci.webp', playUrl: 'https://mdl.ink/Kg2N60', orient: 'portrait', fitContain: true },
      { work: '《农民院士》', award: '编剧作品 · 主旋律院线电影参与', img: 'generated_posters/award_yuanshi.jpg', orient: 'portrait' }
    ];

    const CAT_META = {
      films:     { num: '01 · 影视与 AIGC', title: '影视与 AIGC', desc: '两大主线：AIGC 影像创作，以及传统影视（8 项经核验获奖作品与代表作）。' },
      platforms: { num: '02 · 自研平台', title: '自研平台', desc: 'ÆRA（橙境）无限画布与可视化剪辑平台、剧作工作台 & Skill 套件、望见云共创平台，以及毛事发生宠物上门照护平台。' },
      miniapps:  { num: '03 · 小程序', title: '小程序与轻应用', desc: '开箱即用的实用小程序：批改统计小助手、怪兽课代表（作业闯关可直接玩）与鲜果造物视频点单。' },
      games:     { num: '04 · 互动游戏', title: '互动游戏', desc: '《春城搭子 / 念想春城》《记忆里的炸鸡店》《出气擂台》《瓦猫夜行》。' },
      accounts:  { num: '05 · 内容账号', title: '自营内容账号', desc: '《花主任调解现场》竖屏短视频与中高端品牌 AIGC 视觉企划公众号。' },
      training:  { num: '06 · AIGC 实战培训', title: 'AIGC 实战培训', desc: '望见云 AIGC 实战课：面向小老板、个人工作室、企业与高校的手把手实战带教，以及瓦猫主题品牌共创。' }
    };

    let currentRoute = 'home';

    function go(route) {
      closeModal();
      if (window._v10Stop) window._v10Stop();
      currentRoute = route;
      syncHeaderTheme();
      document.querySelectorAll('.nav-bar button').forEach(b => b.classList.toggle('active', b.dataset.route === route));
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
      syncHeaderTheme();
    }
    document.querySelectorAll('[data-route]').forEach(el => el.addEventListener('click', () => go(el.dataset.route)));

    function renderDesktopOpening() {
      return `
        <!-- 首屏：V10 纯黑空间三维蛛网 × 创作者与银瓷流光女机器人 × 360° 环绕真实影片悬浮视窗 -->
        <section class="v10-space-hero" id="v10SpaceHero" aria-label="星轨电影展厅">
          <canvas class="v10-canvas" id="v10CanvasBack"></canvas>
          <div class="v10-cards-layer" id="v10CardsBack"></div>

          <div class="v10-centerpiece">
            <div class="v10-art-wrap" id="v10ArtWrap">
              <img class="v10-art-img" src="generated_posters/fast/hero_A_fast.webp" fetchpriority="high" decoding="async" alt="真实影像创作者与未来数字缪斯指尖点亮" draggable="false" />
              <div class="v10-spark" aria-hidden="true"></div>
              <div class="v10-hud-tag v10-hud-1"><b>20Y CINEMA</b> · 35MM ARCHIVE</div>
              <div class="v10-hud-tag v10-hud-2"><b>AIGC MUSE</b> · 24.00 FPS</div>
              <div class="v10-hud-tag v10-hud-3"><b>KUNMING</b> · 25.04°N 102.71°E</div>
            </div>
          </div>

          <canvas class="v10-canvas" id="v10CanvasFront"></canvas>
          <div class="v10-cards-layer" id="v10CardsFront"></div>

          <div class="v10-copy-box">
            <div class="v10-kicker">云南飞得很文化传媒有限公司</div>
            <h1 class="v10-h1">不止于影像，<br />让想象在手里发生<span class="mf-dot"></span></h1>
            <p class="v10-sub">二十年电影导演、编剧与自研产品班底，让大银幕审美与 AI 创作自然交汇。</p>
          </div>

          <div class="v10-corner-telemetry" id="v10Telemetry">
            ORBIT AZIMUTH · 000.0°<br />
            ACTIVE REELS · 08 VERIFIED
          </div>

          <div class="v10-bottom-dock">
            <button class="v10-dock-pill" type="button" onclick="go('films')">01 影视与 AIGC</button>
            <button class="v10-dock-pill" type="button" onclick="go('platforms')">02 自研平台</button>
            <button class="v10-dock-pill" type="button" onclick="go('miniapps')">03 小程序</button>
            <button class="v10-dock-pill" type="button" onclick="go('games')">04 互动游戏</button>
            <button class="v10-dock-pill" type="button" onclick="go('accounts')">05 内容账号</button>
            <button class="v10-dock-pill" type="button" onclick="go('training')">06 AIGC 培训</button>
          </div>
        </section>

      `;
    }

    function renderPhoneOpening() {
      const phoneRoutes = [
        ['films', '影视与 AIGC'], ['platforms', '自研平台'], ['miniapps', '小程序'],
        ['games', '互动游戏'], ['accounts', '内容账号'], ['training', 'AIGC 培训']
      ];
      return `
        <section class="v11-phone-hero">
          <div class="container">
            <div class="v11-phone-opening">
              <div>
                <h1 class="v11-phone-title">不止于影像，<br />让想象在手里发生<span class="mf-dot"></span></h1>
                <p class="v11-phone-intro">影视制作、AI 影像与互动体验。</p>
              </div>
              <img class="v11-phone-art" src="generated_posters/fast/hero_A_fast.webp" alt="影像创作者与未来机械伙伴指尖相触" width="1280" height="720" fetchpriority="high" decoding="async" />
            </div>
            <nav class="v11-phone-links" aria-label="公司业务">
              ${phoneRoutes.map(([route,label]) => `<button type="button" onclick="go('${route}')">${label}</button>`).join('')}
            </nav>
          </div>
        </section>
        <section class="v11-phone-works" aria-labelledby="v11-works-title">
          <div class="container">
            <h2 id="v11-works-title">代表作品</h2>
            <div class="v11-phone-work-grid">
              ${V10_ORBIT_FILMS.map((film,index) => `
                <button type="button" class="v11-phone-work" onclick="openOrbitFilm(${index})">
                  <img src="${film.thumb || film.img}" alt="" width="240" height="150" loading="lazy" decoding="async" />
                  <strong>${film.title}</strong><span>${film.sub}</span>
                </button>`).join('')}
            </div>
          </div>
        </section>`;
    }

    function renderHome() {
      const app = document.getElementById('app');
      app.innerHTML = `
        ${mobileEdition ? renderPhoneOpening() : renderDesktopOpening()}
        <!-- 极简大数字 + 滚动逐字点亮大字宣言（MachinaFusion 核心交互） -->
        <section class="mf-metrics-band">
          <div class="container">
            <div class="mf-metrics-grid">
              <div class="mf-stat-list">
                <div class="mf-stat-item">
                  <div class="mf-stat-num">20<i>+</i></div>
                  <div class="mf-stat-label">年传统影视导演、编剧与制片实战</div>
                </div>
                <div class="mf-stat-item">
                  <div class="mf-stat-num">8<i>项</i></div>
                  <div class="mf-stat-label">经核验国家级与省部级荣誉及院线履历</div>
                </div>
                <div class="mf-stat-item">
                  <div class="mf-stat-num">6<i>部</i></div>
                  <div class="mf-stat-label">传统影视与 AIGC 短片免密直看全片</div>
                </div>
                <div class="mf-stat-item">
                  <div class="mf-stat-num">4<i>款</i></div>
                  <div class="mf-stat-label">自研小程序与互动游戏网页直接试玩</div>
                </div>
              </div>
              <div>
                <p class="mf-reveal-text" id="mfRevealText">云南飞得很文化传媒有限公司——把大银幕的叙事审美，带进 AIGC 影像、ÆRA 无限画布、望见云平台、实用小程序与互动游戏，不讲空概念，只交付看得见、点得开、用得上的成品。</p>
              </div>
            </div>
          </div>
        </section>

        <!-- 全宽暗调电影放映巨幕（白 → 暗调银幕 → 白的电影级呼吸反差） -->
        <section class="mf-cinema-band">
          <div class="mf-cinema-beam" aria-hidden="true"></div>
          <div class="container">
            <div class="mf-cinema-inner">
              <div>
                <div class="mf-cinema-label">01 · CINEMA &amp; AIGC SCREENING</div>
                <h2 class="mf-cinema-h2">AIGC，与二十年传统影视。</h2>
                <p class="mf-cinema-p">一边是用导演级镜头语言打造的 AIGC 原创与商业短片，一边是手握 8 项国家级与省部级荣誉的传统影视班底。6 部代表短片已开放免密直看全片。</p>
                <div class="mf-cinema-actions">
                  <button class="mf-btn-light" type="button" onclick="go('films')">进入 01 影视与 AIGC →</button>
                  <button class="mf-btn-ghost" type="button" onclick="openModal('films', 'f-traditional')">▶ 直接看 4 部获奖微电影</button>
                </div>
              </div>
              <div class="mf-reel-grid">
                <div class="mf-reel-card" onclick="openModal('films', 'f-aigc')">
                  <img src="generated_posters/fast/home_real_aigc_wall.webp" loading="lazy" decoding="async" alt="AIGC 代表作" />
                  <div class="mf-reel-cap"><strong>AIGC 商业与原创短片</strong><span>含 2 部免密全片 →</span></div>
                </div>
                <div class="mf-reel-card" onclick="openModal('films', 'f-traditional')">
                  <img src="generated_posters/fast/home_real_film_wall.webp" loading="lazy" decoding="async" alt="传统影视代表作" />
                  <div class="mf-reel-cap"><strong>传统影视 · 8 项荣誉</strong><span>含 4 部免密全片 →</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 02 自研平台：左宣言 + 右 ÆRA 可视化剪辑平台与剧作工作台叠放（纯白底） -->
        <section class="sec-band band-white">
          <div class="container">
            <div class="block-grid">
              <div>
                <span class="block-num">02 · 自研平台</span>
                <h2 class="block-title">ÆRA 可视化剪辑、<br />剧作台与望见云。</h2>
                <p class="block-copy">无限画布与多轨可视化剪辑工作站 ÆRA、20 年编剧方法论剧作工作台 &amp; Skill 套件，以及「望见云」共创平台与「毛事发生」上门照护平台。</p>
                <div class="block-tags">
                  <span class="b-tag">ÆRA 橙境（aereai.cn）</span>
                  <span class="b-tag">剧作工作台 &amp; Skill 套件</span>
                  <span class="b-tag">望见云 · 毛事发生</span>
                </div>
                <button class="btn btn-red" type="button" onclick="go('platforms')">探索全部平台 (4) →</button>
              </div>
              <div class="block-visual" onclick="go('platforms')">
                <div class="collage-duo">
                  <div class="collage-main">
                    <div class="cm-img"><img src="generated_posters/fast/home_hub_01.webp" loading="lazy" decoding="async" alt="ÆRA 可视化剪辑与无限画布平台" /></div>
                    <div class="cm-cap"><span>ÆRA 橙境 · 无限画布与可视化剪辑</span><em>aereai.cn</em></div>
                  </div>
                  <div class="collage-sub">
                    <div class="cs-img"><img src="generated_posters/fast/home_poster_skills.webp" loading="lazy" decoding="async" alt="剧作工作台与 Skill 套件" /></div>
                    <div class="cs-cap"><strong>剧作台 &amp; Skill 套件</strong><span>查看 →</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 03 小程序：三台微笑弧度悬浮真机手机台（浅灰底，点哪台直接玩哪台！） -->
        <section class="sec-band band-light">
          <div class="container">
            <div style="text-align:center; max-width:680px; margin:0 auto;">
              <span class="block-num">03 · 小程序</span>
              <h2 class="block-title">为日常而做的轻应用。</h2>
              <p class="block-copy" style="margin:0 auto 22px; max-width:560px;">离线批改作业、闯关复习和视频点单。</p>
              <button class="btn btn-outline" type="button" onclick="go('miniapps')">查看全部小程序 →</button>
            </div>
            <div class="phone-trio">
              <div class="trio-phone-card" onclick="openModal('miniapps', 't-pigai')">
                <div class="trio-shell"><div class="trio-iframe"><iframe data-lazy-src="demos/pigai/index.html" title="批改统计小助手" loading="lazy" tabindex="-1"></iframe></div></div>
                <strong>批改统计小助手（极简新版）</strong>
                <span>试用</span>
              </div>
              <div class="trio-phone-card" onclick="openModal('miniapps', 't-guaishou')">
                <div class="trio-shell"><div class="trio-iframe"><iframe data-lazy-src="demos/guaishou/index.html" title="怪兽课代表" loading="lazy" tabindex="-1"></iframe></div></div>
                <strong>怪兽课代表（作业闯关）</strong>
                <span>试玩</span>
              </div>
              <div class="trio-phone-card" onclick="openModal('miniapps', 't-xianguo')">
                <div class="trio-shell"><img src="generated_posters/fast/home_xianguo_real.webp" loading="lazy" decoding="async" alt="鲜果造物视频点单" /></div>
                <strong>鲜果造物 · 视频点单</strong>
                <span>查看实机演示 →</span>
              </div>
            </div>
          </div>
        </section>

        <!-- 04 互动游戏：红嘴鸥小铺绝美母图大画幅 + 炸鸡店叠放（纯白底） -->
        <section class="sec-band band-white flip">
          <div class="container">
            <div class="block-grid">
              <div>
                <span class="block-num">04 · 互动游戏</span>
                <h2 class="block-title">把一座城和好故事，<br />做成能玩的游戏。</h2>
                <p class="block-copy">从昆明老城漫游，到街坊经营与瓦猫探险。</p>
                <div class="block-tags">
                  <span class="b-tag">春城搭子</span>
                  <span class="b-tag">记忆里的炸鸡店</span>
                  <span class="b-tag">出气擂台 · 瓦猫夜行</span>
                </div>
                <button class="btn btn-red" type="button" onclick="go('games')">进入互动游戏 (4) →</button>
              </div>
              <div class="block-visual" onclick="go('games')">
                <div class="collage-duo">
                  <div class="collage-main" role="button" tabindex="0" aria-label="试玩春城搭子"
                       onclick="event.stopPropagation(); openModal('games', 'g-chuncheng')"
                       onkeydown="if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); this.click(); }">
                    <div class="cm-img"><img src="generated_posters/fast/home_chuncheng_seagull.webp" loading="lazy" decoding="async" alt="春城搭子 红嘴鸥小铺" /></div>
                    <div class="cm-cap"><span>春城搭子 · 试玩版</span><em style="color:var(--red);">试玩</em></div>
                  </div>
                  <div class="collage-sub">
                    <div class="cs-img"><img src="generated_posters/fast/home_poster_zhajidian.webp" loading="lazy" decoding="async" alt="记忆里的炸鸡店" /></div>
                    <div class="cs-cap"><strong>记忆里的炸鸡店</strong><span>试玩</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 05 内容账号 + 06 AIGC 实战培训：双栏高定杂志对页（浅灰底，收尾利落） -->
        <section class="sec-band band-light" style="border-bottom:0;">
          <div class="container">
            <div class="editorial-spread">
              <div class="spread-card" onclick="go('accounts')">
                <div>
                  <span class="block-num">05 · 自营内容账号</span>
                  <h2 style="font-size:30px; margin:0 0 12px; line-height:1.2;">创作局、灵感场、瑞小熙与花主任</h2>
                  <p style="font-size:15px; color:var(--ink-soft); margin:0 0 22px; line-height:1.75;">覆盖小红书《望见云·创作局》《望见云·灵感场》、公司数字人《瑞小熙的工作室》与宠物喜剧《花主任调解现场》。</p>
                </div>
                <div class="sheet-duo-stage" style="padding:0 0 22px;">
                  <div class="hero-sheet" style="width:170px;"><img src="generated_posters/fast/home_hub_27.webp" loading="lazy" decoding="async" alt="望见云·灵感场" /></div>
                  <div class="hero-sheet" style="width:170px;"><img src="generated_posters/fast/home_hub_25.webp" loading="lazy" decoding="async" alt="望见云·创作局" /></div>
                </div>
                <div style="font-weight:700; color:var(--red);">进入全部 5 个自营账号 →</div>
              </div>

              <div class="spread-card" onclick="go('training')">
                <div>
                  <span class="block-num">06 · AIGC 实战培训</span>
                  <h2 style="font-size:30px; margin:0 0 12px; line-height:1.2;">望见云 AIGC 实战培训与瓦猫大赛</h2>
                  <p style="font-size:15px; color:var(--ink-soft); margin:0 0 20px; line-height:1.75;">高校报告厅与线下沙龙场场满座——小班手把手带教出商用成品，配套瓦猫 AI 创作大赛与品牌共创。</p>
                  <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:22px;">
                    <div style="background:#fff; padding:7px 7px 10px; border-radius:16px; border:1px solid var(--line); box-shadow:0 8px 20px rgba(0,0,0,0.05);">
                      <img src="generated_posters/fast/home_opc_hall.webp" loading="lazy" decoding="async" alt="高校报告厅满座大场景" style="width:100%; aspect-ratio:16/10; object-fit:cover; border-radius:11px; display:block;" />
                      <div style="font-size:12px; font-weight:700; margin-top:7px; padding:0 3px; color:var(--ink);">高校报告厅满座现场</div>
                    </div>
                    <div style="background:#fff; padding:7px 7px 10px; border-radius:16px; border:1px solid var(--line); box-shadow:0 8px 20px rgba(0,0,0,0.05);">
                      <img src="generated_posters/fast/home_opc_salon.webp" loading="lazy" decoding="async" alt="线下AI沙龙满座现场" style="width:100%; aspect-ratio:16/10; object-fit:cover; border-radius:11px; display:block;" />
                      <div style="font-size:12px; font-weight:700; margin-top:7px; padding:0 3px; color:var(--ink);">线下 AI 沙龙满座现场</div>
                    </div>
                  </div>
                </div>
                <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
                  <button class="btn btn-red" style="padding:10px 22px; font-size:13.5px;" type="button" onclick="event.stopPropagation(); go('training');">进入 AIGC 培训与赛事 →</button>
                  <button class="btn btn-outline" style="padding:10px 22px; font-size:13.5px;" type="button" onclick="event.stopPropagation(); go('contact');">联系合作</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 我们是谁 -->
        <section class="sec-band surface reveal" id="about-us">
          <div class="container">
            <div style="background:#fff; border:1px solid var(--line); border-radius:28px; padding:44px 48px; box-shadow:0 16px 40px rgba(0,0,0,0.04);">
              <div style="font-size:12px; font-weight:700; letter-spacing:0.14em; color:var(--red); margin-bottom:10px;">关于我们 · 我们是谁</div>
              <h2 style="font-size:36px; margin:0 0 18px; line-height:1.25;">云南飞得很文化传媒有限公司</h2>
              <p style="font-size:16px; color:var(--ink-soft); line-height:1.85; max-width:820px; margin:0 0 28px;">
                我们扎根云南昆明，是一支既有近二十年传统影视导演、编剧与制片实战班底，又亲手把 AI 做成可用平台、实用小程序与互动游戏的跨界创作团队。旗下拥有 <strong style="color:var(--ink);">ÆRA（橙境）</strong> 与 <strong style="color:var(--ink);">望见云</strong> 两大平台品牌——不讲空概念，只交付看得见、点得开、用得上的成品。
              </p>
              <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:18px; margin-bottom:30px;" class="manifesto-points">
                <div style="background:var(--off-white); border-radius:18px; padding:22px 24px;">
                  <div style="font-size:12px; font-weight:700; color:var(--red); margin-bottom:8px;">01 · 影视与 AIGC 班底</div>
                  <strong style="display:block; font-family:var(--serif); font-size:19px; margin-bottom:8px; color:var(--ink);">导演级叙事与画面把控</strong>
                  <p style="margin:0; font-size:13.5px; color:var(--ink-soft); line-height:1.7;">手握 8 项经核验的传统影视获奖与院线参与履历，并将导演级分镜、美术与后期标准带入 AIGC 商业短片和原创内容。</p>
                </div>
                <div style="background:var(--off-white); border-radius:18px; padding:22px 24px;">
                  <div style="font-size:12px; font-weight:700; color:var(--red); margin-bottom:8px;">02 · 独立产品与互动研发</div>
                  <strong style="display:block; font-family:var(--serif); font-size:19px; margin-bottom:8px; color:var(--ink);">把创意做成直接能用的工具</strong>
                  <p style="margin:0; font-size:13.5px; color:var(--ink-soft); line-height:1.7;">自研 ÆRA 无限画布工作站、望见云共创平台，以及批改统计小助手、怪兽课代表、鲜果造物、记忆里的炸鸡店等真实落地产品。</p>
                </div>
                <div style="background:var(--off-white); border-radius:18px; padding:22px 24px;">
                  <div style="font-size:12px; font-weight:700; color:var(--red); margin-bottom:8px;">03 · 在地文化与实战带教</div>
                  <strong style="display:block; font-family:var(--serif); font-size:19px; margin-bottom:8px; color:var(--ink);">从云南出发，手把手出作品</strong>
                  <p style="margin:0; font-size:13.5px; color:var(--ink-soft); line-height:1.7;">长期深耕瓦猫、春城等云南在地文化 IP，并在高校报告厅与线下沙龙开展小班 AIGC 实战培训，带学员做出真正可商用成品。</p>
                </div>
              </div>
              <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:16px; padding-top:22px; border-top:1px solid var(--line);">
                <div style="font-size:14px; color:var(--ink-soft);">想聊影视、AIGC、小程序、互动游戏或实战培训合作？直接扫码找到我们。</div>
                <button class="btn btn-red" type="button" onclick="go('contact')">扫码联系合作 →</button>
              </div>
            </div>
          </div>
        </section>
      `;
      initV9Motion();
    }

    function renderMediaCard(item) {
      const playTag = item.playable ? `<span class="live-pill">试玩</span>` : (item.videoUrl ? `<span class="live-pill">观看</span>` : '');
      if (item.mediaType === 'cover') {
        return `<div class="pin-media">${playTag}<img src="${item.cover}" alt="${item.name}" loading="lazy" /></div>`;
      }
      if (item.mediaType === 'contain') {
        return `<div class="pin-media contain-mode">${playTag}<img src="${item.cover}" alt="${item.name}" loading="lazy" /></div>`;
      }
      if (item.mediaType === 'phone') {
        return `
          <div class="pin-media phone-mode">
            ${playTag}
            ${item.phoneScreens.map(s => `<div class="small-phone"><img src="${s}" alt="${item.name}" loading="lazy" /></div>`).join('')}
          </div>
        `;
      }
      if (item.mediaType === 'mini-phone-live') {
        return `
          <div class="pin-media phone-mode">
            ${playTag}
            <div class="small-phone"><div class="mini-iframe-wrap"><iframe src="${item.demoUrl}" title="${item.name}" loading="lazy" tabindex="-1"></iframe></div></div>
            <div class="phone-note"><strong>${item.sideTitle}</strong><span>${item.sideNote}</span></div>
          </div>
        `;
      }
      if (item.mediaType === 'portrait') {
        return `
          <div class="pin-media portrait-mode">
            ${item.portraitSheets.map(s => `<div class="small-sheet"><img src="${s}" alt="${item.name}" loading="lazy" /></div>`).join('')}
          </div>
        `;
      }
      return `
        <div class="pin-media editorial-mode">
          <span style="font-family:var(--mono); font-size:10.5px; letter-spacing:0.14em; color:var(--red);">${item.edKicker || ''}</span>
          <div>
            <div class="ed-t">${item.edTitle || item.name}</div>
            <div style="font-size:13px; color:rgba(255,255,255,0.68); margin-top:6px;">${item.edSub || ''}</div>
          </div>
        </div>
      `;
    }

    function renderCategory(catKey) {
      const meta = CAT_META[catKey];
      const list = ITEMS[catKey] || [];
      const app = document.getElementById('app');
      app.innerHTML = `
        <section class="cat-hero ${meta.dark ? 'dark-hero' : ''} reveal">
          <div class="container">
            <button class="btn btn-outline" style="padding:8px 18px; font-size:13px; margin-bottom:22px;" type="button" onclick="go('home')">← 返回首页</button>
            <div style="font-family:var(--mono); font-size:12px; letter-spacing:0.16em; color:var(--red);">${meta.num}</div>
            <h1>${meta.title}</h1>
            <p>${meta.desc}</p>
          </div>
        </section>

        <section class="cat-body reveal">
          <div class="container">
            <div class="item-grid ${list.length <= 2 ? 'cols-2' : ''}">
              ${list.map(item => `
                <article class="pin-item" onclick="openModal('${catKey}', '${item.id}')">
                  ${renderMediaCard(item)}
                  <h3>${item.name}</h3>
                  <p>${item.short}</p>
                  <span class="pin-link">${item.playable ? '试玩 →' : '查看详情与入口 →'}</span>
                </article>
              `).join('')}
            </div>

            ${catKey === 'films' ? `
              <div class="honors-wrap">
                <div style="font-family:var(--mono); font-size:11px; letter-spacing:0.16em; color:var(--red);">8 VERIFIED HONORS</div>
                <h2 style="margin:8px 0 0; font-size:30px;">经核验的传统影视获奖与代表作品</h2>
                <div class="honors-wide-grid">
                  ${AWARDS.filter(a => a.orient === 'wide').map(a => `
                    <div class="honor-tile">
                      <div class="honor-pic is-wide"><img src="${a.img}" alt="${a.work}" loading="lazy" /></div>
                      <strong>${a.work}</strong>
                      <span>${a.award}</span>
                      ${a.playUrl ? `<div style="margin-top:12px;"><a class="btn btn-red" style="padding:7px 16px; font-size:12.5px;" href="${a.playUrl}" target="_blank" rel="noopener">▶ 观看全片 ↗</a></div>` : ''}
                    </div>
                  `).join('')}
                </div>
                <div class="honors-portrait-grid">
                  ${AWARDS.filter(a => a.orient !== 'wide').map(a => `
                    <div class="honor-tile">
                      <div class="honor-pic is-portrait ${a.fitContain ? 'fit-contain' : ''}"><img src="${a.img}" alt="${a.work}" loading="lazy" /></div>
                      <strong>${a.work}</strong>
                      <span>${a.award}</span>
                      ${a.playUrl ? `<div style="margin-top:12px;"><a class="btn btn-red" style="padding:7px 16px; font-size:12.5px;" href="${a.playUrl}" target="_blank" rel="noopener">▶ 观看全片 ↗</a></div>` : ''}
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        </section>
      `;
    }

    function renderAbout() {
      const app = document.getElementById('app');
      app.innerHTML = `
        <section class="cat-hero dark-hero reveal">
          <div class="container">
            <button class="btn btn-outline" style="padding:8px 18px; font-size:13px; margin-bottom:22px;" type="button" onclick="go('home')">← 返回首页</button>
            <div style="font-size:12px; font-weight:700; letter-spacing:0.14em; color:var(--red);">关于我们 · 我们是谁</div>
            <h1>云南飞得很文化传媒有限公司</h1>
            <p>扎根云南昆明——既有近二十年传统影视导演、编剧与制片实战班底，又亲手把 AI 做成可用平台、实用小程序与互动游戏的跨界创作团队。</p>
          </div>
        </section>
        <section class="cat-body reveal">
          <div class="container">
            <div style="background:var(--off-white); border:1px solid var(--line); border-radius:28px; padding:42px 44px; margin-bottom:28px;">
              <p style="font-size:17px; color:var(--ink); line-height:1.9; margin:0 0 28px; max-width:860px;">
                旗下拥有 <strong style="color:var(--red);">ÆRA（橙境）</strong> 与 <strong style="color:var(--red);">望见云</strong> 两大平台品牌。我们不讲空概念，从剧作、美术、镜头语言到软件产品、互动体验与一线小班带教，只交付<strong>看得见、点得开、用得上</strong>的成品。
              </p>
              <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:18px;" class="manifesto-points">
                <div style="background:#fff; border:1px solid var(--line); border-radius:18px; padding:24px;">
                  <div style="font-size:12px; font-weight:700; color:var(--red); margin-bottom:8px;">01 · 影视与 AIGC 班底</div>
                  <strong style="display:block; font-family:var(--serif); font-size:20px; margin-bottom:8px; color:var(--ink);">导演级叙事与画面把控</strong>
                  <p style="margin:0; font-size:14px; color:var(--ink-soft); line-height:1.75;">手握 8 项经核验的传统影视获奖与院线参与履历，并将导演级分镜、美术与后期标准带入 AIGC 商业短片和原创内容。</p>
                </div>
                <div style="background:#fff; border:1px solid var(--line); border-radius:18px; padding:24px;">
                  <div style="font-size:12px; font-weight:700; color:var(--red); margin-bottom:8px;">02 · 独立产品与互动研发</div>
                  <strong style="display:block; font-family:var(--serif); font-size:20px; margin-bottom:8px; color:var(--ink);">把创意做成直接能用的工具</strong>
                  <p style="margin:0; font-size:14px; color:var(--ink-soft); line-height:1.75;">自研 ÆRA 无限画布工作站、望见云共创平台，以及批改统计小助手、怪兽课代表、鲜果造物、记忆里的炸鸡店等真实落地产品。</p>
                </div>
                <div style="background:#fff; border:1px solid var(--line); border-radius:18px; padding:24px;">
                  <div style="font-size:12px; font-weight:700; color:var(--red); margin-bottom:8px;">03 · 在地文化与实战带教</div>
                  <strong style="display:block; font-family:var(--serif); font-size:20px; margin-bottom:8px; color:var(--ink);">从云南出发，手把手出作品</strong>
                  <p style="margin:0; font-size:14px; color:var(--ink-soft); line-height:1.75;">长期深耕瓦猫、春城等云南在地文化 IP，并在高校报告厅与线下沙龙开展小班 AIGC 实战培训，带学员做出真正可商用成品。</p>
                </div>
              </div>
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:16px; background:#fff; border:1px solid var(--line); border-radius:22px; padding:26px 32px;">
              <div>
                <strong style="display:block; font-size:18px; margin-bottom:4px;">想进一步了解或对接具体合作？</strong>
                <span style="font-size:14px; color:var(--ink-soft);">直接进入联系合作页扫码添加商务微信，一对一沟通。</span>
              </div>
              <button class="btn btn-red" type="button" onclick="go('contact')">去联系合作 →</button>
            </div>
          </div>
        </section>
      `;
    }

    function renderContact() {
      const app = document.getElementById('app');
      app.innerHTML = `
        <section class="cat-hero dark-hero reveal">
          <div class="container">
            <button class="btn btn-outline" style="padding:8px 18px; font-size:13px; margin-bottom:22px;" type="button" onclick="go('home')">← 返回首页</button>
            <div style="font-size:12px; font-weight:700; letter-spacing:0.14em; color:var(--red);">商务合作 · 唯一总对接入口</div>
            <h1>联系合作</h1>
            <p>云南飞得很文化传媒有限公司（云南昆明）。欢迎影视制片、AIGC 影像、小程序开发、文旅互动游戏与望见云实战培训合作。</p>
          </div>
        </section>
        <section class="cat-body reveal">
          <div class="container">
            <div style="max-width:780px; margin:0 auto; background:var(--off-white); border:1px solid var(--line); border-radius:28px; padding:40px 44px; display:flex; align-items:center; justify-content:space-between; gap:36px; flex-wrap:wrap;">
              <div style="flex:1; min-width:260px;">
                <span style="display:inline-block; font-size:12px; font-weight:700; color:var(--red); letter-spacing:0.1em; margin-bottom:10px;">直接联系我们</span>
                <h2 style="margin:0 0 12px; font-size:30px; line-height:1.25;">商务合作 · 微信直连</h2>
                <p style="margin:0 0 18px; font-size:15px; color:var(--ink-soft); line-height:1.8;">
                  使用微信扫一扫（手机端长按识别右侧二维码），即可直接添加商务对接微信「望见云」，一对一沟通需求与档期。
                </p>
                <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:16px;">
                  <span style="background:#fff; border:1px solid var(--line); padding:6px 14px; border-radius:999px; font-size:12.5px; color:var(--ink);">传统影视 &amp; 宣传片</span>
                  <span style="background:#fff; border:1px solid var(--line); padding:6px 14px; border-radius:999px; font-size:12.5px; color:var(--ink);">AIGC 商业短片</span>
                  <span style="background:#fff; border:1px solid var(--line); padding:6px 14px; border-radius:999px; font-size:12.5px; color:var(--ink);">小程序 / 互动游戏</span>
                  <span style="background:#fff; border:1px solid var(--line); padding:6px 14px; border-radius:999px; font-size:12.5px; color:var(--ink);">AIGC 实战培训</span>
                </div>
                <div style="font-size:13px; color:var(--ink-mute);">主体：云南飞得很文化传媒有限公司 · 云南昆明</div>
              </div>
              <div style="flex:0 0 auto; margin:0 auto; text-align:center;">
                <div style="width:220px; height:220px; background:#fff; border-radius:20px; padding:12px; border:1px solid var(--line); box-shadow:0 16px 36px rgba(0,0,0,0.08);">
                  <img src="generated_posters/qr_business_wechat.png" alt="云南飞得很商务合作微信二维码" style="width:100%; height:100%; object-fit:contain; display:block; border-radius:10px;" />
                </div>
                <div style="margin-top:12px; font-size:13px; font-weight:700; color:var(--ink);">微信扫码 / 长按识别添加好友</div>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    function render() {
      if (currentRoute === 'home') renderHome();
      else if (currentRoute === 'about') renderAbout();
      else if (currentRoute === 'contact') renderContact();
      else if (CAT_META[currentRoute]) renderCategory(currentRoute);
    }

    /* ====== 弹窗系统 ====== */
    const modalMask = document.getElementById('modalMask');
    const modalBox = document.getElementById('modalBox');
    function closeModal() { modalMask.classList.remove('open'); modalBox.innerHTML = ''; document.body.style.overflow = ''; }
    modalMask.addEventListener('click', e => { if (e.target === modalMask) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && modalMask.classList.contains('open')) closeModal(); });

    function openModal(catKey, id) {
      const item = (ITEMS[catKey] || []).find(x => x.id === id);
      if (!item) return;
      if (item.mobileDirect && mobileEdition) {
        location.assign(item.demoUrl);
        return;
      }
      document.body.style.overflow = 'hidden';
      modalMask.classList.add('open');

      if (item.videoUrl) {
        const vRight = item.qrImg
          ? `<div class="qr-mini" style="border:1px solid var(--line); padding:4px;"><img src="${item.qrImg}" alt="扫码关注" style="width:100%; height:100%; object-fit:contain; border-radius:8px;" /></div>`
          : `<button class="btn btn-red" style="padding:10px 20px; font-size:13.5px;" type="button" onclick="closeModal(); go('contact');">扫码联系 →</button>`;
        modalBox.innerHTML = `
          <button class="modal-close" type="button" onclick="closeModal()">×</button>
          <div class="playable-grid">
            <div>
              <div class="live-phone" style="height:auto; aspect-ratio:9/16; max-height:76vh; display:flex; align-items:center; justify-content:center; background:#000;">
                <video src="${item.videoUrl}" controls playsinline preload="metadata" style="width:100%; height:100%; border-radius:28px; object-fit:contain; background:#000;"></video>
              </div>
            </div>
            <div style="padding-top:10px;">
              <div style="font-size:12px; font-weight:700; color:var(--red); letter-spacing:0.1em;">${item.videoLabel || '在线视频试看'}</div>
              <h2 style="font-size:30px; margin:8px 0 14px;">${item.name}</h2>
              <p style="font-size:15px; color:var(--ink-soft); line-height:1.8; margin:0 0 20px;">${item.detail}</p>
              <div class="access-bar">
                <div style="flex:1;"><strong style="display:block; margin-bottom:4px;">${item.accessLabel}</strong><span style="font-size:13px; color:var(--ink-soft);">${item.accessNote}</span></div>
                ${vRight}
              </div>
            </div>
          </div>
        `;
        return;
      }

      if (item.playable && item.demoUrl) {
        modalBox.innerHTML = `
          <button class="modal-close" type="button" onclick="closeModal()">×</button>
          <div class="playable-grid">
            <div>
              <div class="live-phone">
                <div class="live-phone-notch"></div>
                <iframe id="liveFrame" src="${item.demoUrl}" title="${item.name}" allow="autoplay; microphone"></iframe>
              </div>
              <div class="phone-tools">
                <button class="tool-chip" type="button" onclick="document.getElementById('liveFrame').src='${item.demoUrl}'">↻ 重新开始</button>
                <a class="tool-chip" href="${item.demoUrl}" target="_blank" rel="noopener">独立打开</a>
              </div>
            </div>
            <div style="padding-top:10px;">
              <div style="font-family:var(--mono); font-size:11px; color:var(--red); letter-spacing:0.12em;">LIVE PLAYABLE DEMO</div>
              <h2 style="font-size:32px; margin:8px 0 14px;">${item.name}</h2>
              <p style="font-size:15px; color:var(--ink-soft); line-height:1.8; margin:0 0 20px;">${item.detail}</p>
              <ul class="scope-ul">${item.highlights.map(h => `<li>${h}</li>`).join('')}</ul>
            </div>
          </div>
        `;
        return;
      }

      if (item.isSkillSuite) {
        modalBox.innerHTML = `
          <button class="modal-close" type="button" onclick="closeModal()">×</button>
          <div class="modal-pad">
            <div class="modal-wide-pic"><img src="${item.cover}" alt="${item.name}" /></div>
            <div style="font-family:var(--mono); font-size:11px; color:var(--red); letter-spacing:0.12em;">SELF-DEVELOPED SKILL SUITE</div>
            <h2 style="font-size:30px; margin:8px 0 12px;">${item.name}</h2>
            <p style="font-size:15px; color:var(--ink-soft); line-height:1.8; margin:0;">${item.detail}</p>
            <div class="skill-tabs">
              ${item.skillModules.map((m, i) => `<button class="skill-tab ${i === 0 ? 'active' : ''}" type="button" onclick="switchSkill(${i}, this)">${m.title}</button>`).join('')}
            </div>
            <div class="skill-box" id="skillBoxText">${item.skillModules[0].desc}</div>
            <div class="access-bar">
              <div style="flex:1;"><strong style="display:block; margin-bottom:4px;">${item.accessLabel}</strong><span style="font-size:13px; color:var(--ink-soft);">${item.accessNote}</span></div>
              <button class="btn btn-black" style="padding:10px 20px; font-size:13.5px;" type="button" onclick="closeModal(); go('contact');">预约演示 →</button>
            </div>
          </div>
        `;
        window._skillMods = item.skillModules;
        return;
      }

      const watchLinksHtml = (item.watchLinks && item.watchLinks.length) ? `
        <div style="margin:18px 0 4px; padding:16px 18px; border-radius:14px; background:var(--surface); border:1px solid var(--line);">
          <div style="font-size:12px; font-weight:700; color:var(--red); letter-spacing:0.08em; margin-bottom:10px;">▶ 在线免密观看全片</div>
          <div style="display:flex; flex-wrap:wrap; gap:10px;">
            ${item.watchLinks.map(w => `<a class="btn btn-red" style="padding:9px 16px; font-size:13px;" href="${w.url}" target="_blank" rel="noopener">▶ ${w.title} ↗</a>`).join('')}
          </div>
        </div>
      ` : '';

      const accessHtml = `
        <div class="access-bar">
          <div style="flex:1; min-width:210px;">
            <strong style="display:block; margin-bottom:4px;">${item.accessLabel || '联系获取完整体验'}</strong>
            <span style="font-size:13px; color:var(--ink-soft);">${item.accessNote || ''}</span>
          </div>
          ${item.accessUrl ? `<a class="btn btn-black" style="padding:10px 20px; font-size:13.5px;" href="${item.accessUrl}" target="_blank" rel="noopener">立即直达 ↗</a>`
            : item.qrImg ? `<div class="qr-mini" style="border:1px solid var(--line); padding:4px;"><img src="${item.qrImg}" alt="扫码进入" style="width:100%; height:100%; object-fit:contain; border-radius:8px;" /></div>`
            : item.accessType === 'search' ? ''
            : `<button class="btn btn-black" style="padding:10px 20px; font-size:13.5px;" type="button" onclick="closeModal(); go('contact');">联系获取 →</button>`}
        </div>
      `;

      const isVert = item.mediaType === 'phone' || item.mediaType === 'portrait';
      if (isVert && item.gallery && item.gallery.length) {
        modalBox.innerHTML = `
          <button class="modal-close" type="button" onclick="closeModal()">×</button>
          <div class="modal-vert">
            <div>
              <div class="modal-phone-pic"><img id="mImg" src="${item.gallery[0].src}" alt="${item.name}" /></div>
              <div id="mCap" style="text-align:center; font-size:12.5px; color:var(--ink-mute); margin-top:8px;">${item.gallery[0].cap}</div>
              <div class="thumbs">${item.gallery.map((g, i) => `<button class="thumb ${i === 0 ? 'active' : ''}" type="button" onclick="swapImg('${g.src}', '${g.cap}', this)"><img src="${g.src}" alt="${g.cap}" /></button>`).join('')}</div>
            </div>
            <div style="padding-top:10px;">
              <h2 style="font-size:30px; margin:0 0 12px;">${item.name}</h2>
              <p style="font-size:15px; color:var(--ink-soft); line-height:1.8;">${item.detail}</p>
              ${accessHtml}
            </div>
          </div>
        `;
      } else if (item.posterGallery && item.gallery && item.gallery.length) {
        modalBox.innerHTML = `
          <button class="modal-close" type="button" onclick="closeModal()">×</button>
          <div class="modal-pad">
            <div class="poster-stage">
              <div class="poster-frame"><img id="mImg" src="${item.gallery[0].src}" alt="${item.name}" /></div>
              <div id="mCap" style="text-align:center; font-size:13px; color:var(--ink-soft); margin-top:14px; font-weight:600;">${item.gallery[0].cap}</div>
            </div>
            <div class="poster-pills">
              ${item.gallery.map((g, i) => `<button class="poster-pill ${i === 0 ? 'active' : ''}" type="button" onclick="swapImg('${g.src}', '${g.cap}', this)">${g.label || g.cap}</button>`).join('')}
            </div>
            <h2 style="font-size:30px; margin:0 0 12px;">${item.name}</h2>
            <p style="font-size:15px; color:var(--ink-soft); line-height:1.8;">${item.detail}</p>
            ${watchLinksHtml}
            ${accessHtml}
          </div>
        `;
      } else {
        const hasGal = item.gallery && item.gallery.length;
        modalBox.innerHTML = `
          <button class="modal-close" type="button" onclick="closeModal()">×</button>
          <div class="modal-pad">
            ${hasGal ? `
              <div class="modal-wide-pic"><img id="mImg" src="${item.gallery[0].src}" alt="${item.name}" /></div>
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
                <span id="mCap" style="font-size:13px; color:var(--ink-mute);">${item.gallery[0].cap}</span>
                <div class="thumbs" style="margin-top:0;">${item.gallery.map((g, i) => `<button class="thumb ${i === 0 ? 'active' : ''}" type="button" onclick="swapImg('${g.src}', '${g.cap}', this)"><img src="${g.src}" alt="${g.cap}" /></button>`).join('')}</div>
              </div>
            ` : ''}
            <h2 style="font-size:30px; margin:0 0 12px;">${item.name}</h2>
            <p style="font-size:15px; color:var(--ink-soft); line-height:1.8;">${item.detail}</p>
            ${watchLinksHtml}
            ${accessHtml}
          </div>
        `;
      }
    }

    function swapImg(src, cap, btn) {
      document.getElementById('mImg').src = src;
      document.getElementById('mCap').textContent = cap;
      btn.parentElement.querySelectorAll('.thumb, .poster-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }

    function switchSkill(i, btn) {
      const m = (window._skillMods || [])[i];
      if (!m) return;
      document.getElementById('skillBoxText').textContent = m.desc;
      btn.parentElement.querySelectorAll('.skill-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }


    /* ====== V9 自动进场与滚动逐字点亮引擎 ====== */

    /* ====== V10 三维空间蛛网 + 真实获奖作品 360° 环绕悬浮交互引擎 ====== */
    const V10_ORBIT_FILMS = [
      { code: 'FILM 01', kind: 'film', title: '《大山小事》', sub: '公安部一等奖', badge: '▶ 18:11 全片', img: 'generated_posters/award_dashan.jpg', thumb: 'generated_posters/fast/thumb_award_dashan.webp', playUrl: 'https://mdl.ink/MIdTR4', modalCat: 'films', modalId: 'f-traditional', angle: 0.15, y: 0.18, r: 1.02 },
      { code: 'AIGC 02', kind: 'aigc', title: '《低头魔》', sub: 'AIGC创意短片', badge: '▶ 04:53 全片', img: 'generated_posters/real_aigc_4.jpg', thumb: 'generated_posters/fast/thumb_real_aigc_4.webp', playUrl: 'https://mdl.ink/S77qO7', modalCat: 'films', modalId: 'f-aigc', angle: 0.95, y: -0.24, r: 1.06 },
      { code: 'FILM 03', kind: 'film', title: '《针途》系列', sub: '省公安厅一等奖', badge: '▶ 29:50 全片', img: 'generated_posters/award_zhentu.jpg', thumb: 'generated_posters/fast/thumb_award_zhentu.webp', playUrl: 'https://mdl.ink/GgVTRy', modalCat: 'films', modalId: 'f-traditional', angle: 1.72, y: 0.25, r: 0.96 },
      { code: 'AIGC 04', kind: 'aigc', title: '《没用的东西》', sub: 'AIGC原创短片', badge: '▶ 04:11 全片', img: 'generated_posters/real_aigc_wall.jpg', thumb: 'generated_posters/fast/thumb_real_aigc_wall.webp', playUrl: 'https://mdl.ink/ITmqh0', modalCat: 'films', modalId: 'f-aigc', angle: 2.52, y: -0.14, r: 1.04 },
      { code: 'FILM 05', kind: 'film', title: '《暖阳》', sub: '省级获奖微电影', badge: '▶ 28:51 全片', img: 'generated_posters/award_nuanyang.jpg', thumb: 'generated_posters/fast/thumb_award_nuanyang.webp', playUrl: 'https://mdl.ink/UlZN5Y', modalCat: 'films', modalId: 'f-traditional', angle: 3.30, y: 0.22, r: 0.98 },
      { code: 'FILM 06', kind: 'film', title: '《时光机》', sub: '消防公益微电影', badge: '▶ 04:24 全片', img: 'generated_posters/award_pengci.jpg', thumb: 'generated_posters/fast/thumb_award_pengci.webp', playUrl: 'https://mdl.ink/Kg2N60', modalCat: 'films', modalId: 'f-traditional', angle: 4.08, y: -0.22, r: 1.05 },
      { code: 'AIGC 07', kind: 'aigc', title: '《西西山山游昆明》', sub: 'AIGC文旅短片', badge: '查看剧照 →', img: 'generated_posters/real_aigc_1.jpg', thumb: 'generated_posters/fast/thumb_real_aigc_1.webp', playUrl: '', modalCat: 'films', modalId: 'f-aigc', angle: 4.86, y: 0.14, r: 0.95 },
      { code: 'FILM 08', kind: 'film', title: '《杀局》', sub: '金麒麟最佳影片', badge: '荣誉详情 →', img: 'generated_posters/award_shaju.jpg', thumb: 'generated_posters/fast/thumb_award_shaju.webp', playUrl: '', modalCat: 'films', modalId: 'f-traditional', angle: 5.62, y: -0.20, r: 1.00 }
    ];


    function openOrbitFilm(idx) {
      const film = V10_ORBIT_FILMS[idx];
      if (!film) return;
      if (!film.playUrl) {
        openModal(film.modalCat, film.modalId);
        return;
      }
      modalBox.innerHTML = `
        <button class="modal-close" type="button" onclick="closeModal()" aria-label="关闭">×</button>
        <div class="modal-pad">
          <div class="v11-open-poster"><img src="${film.img}" alt="${film.title}" /></div>
          <h2 style="font-size:28px;margin:0 0 6px;">${film.title}</h2>
          <p style="color:var(--ink-soft);margin:0 0 16px;">${film.sub}</p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <a class="btn btn-red" href="${film.playUrl}" target="_blank" rel="noopener">▶ 观看全片</a>
            <button class="btn btn-outline" type="button" onclick="go('${film.modalCat}')">更多影视作品</button>
          </div>
        </div>`;
      modalMask.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function syncHeaderTheme() {
      const hdr = document.querySelector('.top-header');
      if (!hdr) return;
      document.body.classList.toggle('route-home', currentRoute === 'home');
      if (mobileEdition || currentRoute !== 'home') {
        hdr.classList.remove('on-dark');
        return;
      }
      const hero = document.getElementById('v10SpaceHero');
      const threshold = hero ? (hero.offsetHeight - 76) : 640;
      hdr.classList.toggle('on-dark', (window.scrollY || 0) < threshold);
    }

    function initV10SpaceStage() {
      if (window._v10Stop) window._v10Stop();
      syncHeaderTheme();
      const stage = document.getElementById('v10SpaceHero');
      const cBack = document.getElementById('v10CanvasBack');
      const cFront = document.getElementById('v10CanvasFront');
      const lBack = document.getElementById('v10CardsBack');
      const lFront = document.getElementById('v10CardsFront');
      const teleEl = document.getElementById('v10Telemetry');
      if (!stage || !cBack || !cFront || !lBack || !lFront) return;

      const ctxBack = cBack.getContext('2d');
      const ctxFront = cFront.getContext('2d');
      let W = 0, H = 0;
      let frame = 0;
      const controller = new AbortController();
      const signal = controller.signal;
      const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
      function listen(target, type, handler) { target.addEventListener(type, handler, { signal }); }

      function resize() {
        syncHeaderTheme();
        W = stage.offsetWidth;
        H = stage.offsetHeight;
        if (!W || !H) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        cBack.width = Math.max(1, W * dpr); cBack.height = Math.max(1, H * dpr);
        cFront.width = Math.max(1, W * dpr); cFront.height = Math.max(1, H * dpr);
        ctxBack.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctxFront.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      resize();
      window._v10Resize = resize;
      listen(window, 'resize', resize);
      window._v10Stop = () => {
        controller.abort();
        cancelAnimationFrame(frame);
        window._v10Resize = null;
        window._v10Stop = null;
      };

      // Build 3D spatial spiderweb nodes & edges (TouchDesigner topology)
      const nodes = [];
      const N_NODES = 58;
      for (let i = 0; i < N_NODES; i++) {
        const ring = i % 3;
        const a = (i / N_NODES) * Math.PI * 2 + (ring * 0.41);
        const rad = (ring === 0 ? 1.12 : ring === 1 ? 0.84 : 1.34) * (0.9 + 0.2 * Math.sin(i * 2.7));
        const y = ((i * 37 % 100) / 100 - 0.5) * (ring === 2 ? 0.92 : 0.68);
        nodes.push({
          a, rad, y,
          label: (i % 9 === 0) ? ((i * 0.137).toFixed(3)) : ''
        });
      }
      const edges = [];
      for (let i = 0; i < N_NODES; i++) {
        edges.push([i, (i + 1) % N_NODES]);
        if (i % 2 === 0) edges.push([i, (i + 5) % N_NODES]);
        if (i % 4 === 0) edges.push([i, (i + 11) % N_NODES]);
      }

      // Create 8 real floating film monitor DOM elements
      const winEls = V10_ORBIT_FILMS.map((f, idx) => {
        const el = document.createElement('div');
        el.className = 'v10-film-win';
        el.setAttribute('role', 'button');
        el.setAttribute('aria-label', f.title);
        el.tabIndex = 0;
        el.innerHTML = `
          <div class="v10-win-head">
            <span class="v10-win-dot ${f.kind === 'aigc' ? 'is-aigc' : ''}"><i></i>${f.code}</span>
            <span>24FPS</span>
          </div>
          <div class="v10-win-screen">
            <img src="${f.thumb || f.img}" alt="${f.title}" decoding="async" draggable="false" />
            <span class="v10-win-play">${f.badge}</span>
          </div>
          <div class="v10-win-foot">
            <span class="v10-win-title">${f.title}</span>
            <span class="v10-win-sub">${f.sub}</span>
          </div>
        `;
        listen(el, 'click', e => {
          e.stopPropagation();
          if (performance.now() < suppressClickUntil && e.detail !== 0) return;
          openOrbitFilm(idx);
        });
        listen(el, 'keydown', e => {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          e.preventDefault();
          openOrbitFilm(idx);
        });
        lFront.appendChild(el);
        return { el, data: f, curSide: 'front' };
      });

      let rotY = -0.22;
      let rotX = 0.08;
      let targetRotX = 0.08;
      let velY = 0.0024;
      let activePointer = null;
      let lastX = 0, lastY = 0, dragMoved = 0;
      let suppressClickUntil = 0;

      listen(stage, 'pointerdown', e => {
        if (!e.isPrimary || e.button !== 0 || e.target.closest('button, a') || activePointer !== null) return;
        activePointer = e.pointerId;
        dragMoved = 0;
        lastX = e.clientX;
        lastY = e.clientY;
        velY = 0;
      });
      listen(window, 'pointermove', e => {
        if (e.pointerId !== activePointer) return;
        const rawDX = e.clientX - lastX;
        const rawDY = e.clientY - lastY;
        dragMoved += Math.hypot(rawDX, rawDY);
        if (dragMoved < 7) return;
        if (!stage.hasPointerCapture(e.pointerId)) stage.setPointerCapture(e.pointerId);
        stage.classList.add('is-dragging');
        lastX = e.clientX;
        lastY = e.clientY;
        rotY += rawDX * 0.0062;
        velY = Math.max(-0.08, Math.min(0.08, rawDX * 0.0038));
        targetRotX = Math.max(-0.26, Math.min(0.32, targetRotX + rawDY * 0.0022));
      });
      function endPointer(e) {
        if (activePointer === null || (e.type !== 'blur' && e.pointerId !== activePointer)) return;
        if (dragMoved >= 7) suppressClickUntil = performance.now() + 300;
        activePointer = null;
        stage.classList.remove('is-dragging');
      }
      listen(window, 'pointerup', endPointer);
      listen(window, 'pointercancel', endPointer);
      listen(window, 'blur', endPointer);
      const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

      function project3D(x, y, z, rxRadius, ryRadius) {
        // Rotate around Y then tilt around X
        const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
        const y1 = y * cosX - z * sinX;
        const z1 = y * sinX + z * cosX;
        const fov = 2.65;
        const scale = fov / (fov - z1 * 0.72);
        return {
          sx: W * 0.58 + x * rxRadius * scale,
          sy: H * 0.54 + y1 * ryRadius * scale,
          z: z1,
          scale
        };
      }

      let lastTelemetryAngle = '';
      function tick() {
        if (!stage.isConnected) return;
        frame = requestAnimationFrame(tick);
        if (!W || !H || !stage.offsetWidth) return;

        const isDragging = stage.classList.contains('is-dragging');
        const hovered = finePointer.matches && !!lFront.querySelector('.v10-film-win:hover');
        const focused = lFront.contains(document.activeElement);
        const paused = !isDragging && (hovered || focused || modalMask.classList.contains('open') || reducedMotion.matches || activePointer !== null);
        if (paused) {
          velY = 0;
          targetRotX = rotX;
        } else {
          if (!isDragging) {
            velY += (0.0018 - velY) * 0.05;
            rotY += velY;
            targetRotX += (0.08 - targetRotX) * 0.06;
          }
          rotX += (targetRotX - rotX) * 0.12;
        }

        if (teleEl) {
          const deg = (((rotY * 180 / Math.PI) % 360) + 360) % 360;
          const label = deg.toFixed(1).padStart(5, '0');
          if (label !== lastTelemetryAngle) {
            lastTelemetryAngle = label;
            teleEl.innerHTML = `ORBIT AZIMUTH · ${label}°<br />ACTIVE REELS · 08 VERIFIED`;
          }
        }

        ctxBack.clearRect(0, 0, W, H);
        ctxFront.clearRect(0, 0, W, H);

        const rxR = Math.min(W * 0.43, 590);
        const ryR = Math.min(H * 0.36, 310);

        const pNodes = nodes.map(n => {
          const ang = n.a + rotY;
          const x = Math.cos(ang) * n.rad;
          const z = Math.sin(ang) * n.rad;
          return { ...project3D(x, n.y, z, rxR, ryR), label: n.label };
        });

        // Draw 3D spatial spiderweb lines split between back (z < 0) and front (z >= 0)
        for (let i = 0; i < edges.length; i++) {
          const a = pNodes[edges[i][0]];
          const b = pNodes[edges[i][1]];
          const midZ = (a.z + b.z) * 0.5;
          const ctx = midZ < 0 ? ctxBack : ctxFront;
          const alpha = midZ < 0 ? 0.085 : 0.18;
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.lineWidth = midZ < 0 ? 0.65 : 0.85;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }

        // Draw node crosshairs & micro coordinates
        ctxBack.font = '9px "SF Mono", Menlo, monospace';
        ctxFront.font = '9px "SF Mono", Menlo, monospace';
        for (let i = 0; i < pNodes.length; i++) {
          const p = pNodes[i];
          const isBack = p.z < 0;
          const ctx = isBack ? ctxBack : ctxFront;
          const al = isBack ? 0.22 : 0.52;
          ctx.fillStyle = `rgba(255, 255, 255, ${al})`;
          ctx.fillRect(p.sx - 1.2, p.sy - 1.2, 2.4, 2.4);
          if (p.label) {
            ctx.fillStyle = `rgba(255, 255, 255, ${isBack ? 0.16 : 0.36})`;
            ctx.fillText(p.label, p.sx + 6, p.sy - 4);
          }
        }

        // Project & update the 8 orbiting real film monitor windows!
        const cardRx = Math.min(W * 0.36, 485);
        const cardRy = Math.min(H * 0.23, 195);
        for (let i = 0; i < winEls.length; i++) {
          const item = winEls[i];
          const f = item.data;
          const ang = f.angle + rotY;
          const x = Math.cos(ang) * f.r;
          const z = Math.sin(ang) * f.r;
          const p = project3D(x, f.y, z, cardRx, cardRy);
          const isBack = p.z < -0.05;

          // Move DOM node between back layer (occluded behind creator/android!) and front layer
          if (isBack && item.curSide !== 'back') {
            lBack.appendChild(item.el);
            item.el.classList.add('is-back');
            item.el.tabIndex = -1;
            item.curSide = 'back';
          } else if (!isBack && item.curSide !== 'front') {
            lFront.appendChild(item.el);
            item.el.classList.remove('is-back');
            item.el.tabIndex = 0;
            item.curSide = 'front';
          }

          // Tether line connecting film window to nearest constellation node
          const anchor = pNodes[(i * 7) % pNodes.length];
          const tCtx = isBack ? ctxBack : ctxFront;
          tCtx.strokeStyle = isBack ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.26)';
          tCtx.lineWidth = 0.75;
          tCtx.beginPath();
          tCtx.moveTo(anchor.sx, anchor.sy);
          tCtx.lineTo(p.sx, p.sy);
          tCtx.stroke();

          const sc = Math.max(0.56, Math.min(1.16, p.scale * 0.88));
          const op = isBack ? Math.max(0.24, 0.58 + p.z * 0.3) : Math.min(1, 0.76 + p.z * 0.35);
          item.el.style.transform = `translate3d(${(p.sx - W * 0.5).toFixed(1)}px, ${(p.sy - H * 0.5).toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
          item.el.style.opacity = op.toFixed(3);
          item.el.style.zIndex = String(Math.round((p.z + 2) * 10));
        }

      }

      frame = requestAnimationFrame(tick);
    }

    function initV9Motion() {
      if (!mobileEdition) initV10SpaceStage();
      const lazyFrames = document.querySelectorAll('iframe[data-lazy-src]');
      if (lazyFrames.length && 'IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach(en => {
            if (en.isIntersecting) {
              const fr = en.target;
              if (fr.dataset.lazySrc) { fr.src = fr.dataset.lazySrc; fr.removeAttribute('data-lazy-src'); }
              io.unobserve(fr);
            }
          });
        }, { rootMargin: '500px 0px' });
        lazyFrames.forEach(fr => io.observe(fr));
      } else {
        lazyFrames.forEach(fr => { fr.src = fr.dataset.lazySrc; });
      }
      const hero = document.getElementById('mfHero');
      if (hero) {
        requestAnimationFrame(() => setTimeout(() => hero.classList.add('is-ready'), 80));
      }
      const revealEl = document.getElementById('mfRevealText');
      let chars = [];
      if (!mobileEdition && revealEl && !revealEl.dataset.split) {
        revealEl.dataset.split = '1';
        const txt = revealEl.textContent;
        revealEl.innerHTML = Array.from(txt).map(ch => `<span class="mf-ch">${ch}</span>`).join('');
        chars = Array.from(revealEl.querySelectorAll('.mf-ch'));
      }
      function onScroll() {
        const y = window.scrollY || 0;
        if (hero) {
          const shift = Math.min(34, y * 0.08);
          hero.style.setProperty('--scroll-converge', shift.toFixed(1) + 'px');
        }
        if (revealEl && chars.length) {
          const rect = revealEl.getBoundingClientRect();
          const vh = window.innerHeight || 800;
          const progress = Math.max(0.18, Math.min(1, (vh * 0.86 - rect.top) / (vh * 0.62)));
          const litCount = Math.floor(progress * chars.length);
          chars.forEach((el, i) => {
            el.classList.toggle('lit', i < litCount);
          });
        }
      }
      window.removeEventListener('scroll', window._v9Scroll);
      window._v9Scroll = onScroll;
      window.addEventListener('scroll', onScroll, { passive: true });
      window.removeEventListener('scroll', syncHeaderTheme);
      window.addEventListener('scroll', syncHeaderTheme, { passive: true });
      onScroll();
    }

    renderHome();