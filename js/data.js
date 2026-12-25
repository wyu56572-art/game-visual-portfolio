// Portfolio Data — 虞伟华 · YU WEIHUA (2026 Game Visual Design Portfolio)
window.PORTFOLIO_DATA = {
  designer: {
    nameCn: '虞伟华',
    nameEn: 'YU WEIHUA',
    role: '游戏视觉设计师 · 主视觉 / UI / 运营活动 / 动画设计',
    direction: '游戏美术 · 角色特效 · 游戏视觉 / UI',
    wechat: 'ywh2105612934',
    email: '2473444254@qq.com',
    bio: '视觉传达设计专业，长期深度游玩 MOBA、FPS、动作、策略等多品类游戏，习惯从玩家视角拆解玩法节奏、角色表现与界面信息层级。具备平面美术、角色与特效制作经验，参与过多款微信小程序游戏的美术落地，熟悉角色立绘、UI 图标、场景素材、动态特效及部分 3D 的制作与规范交付。拥有品牌视觉、影视影像和 UI 设计基础，审美与画面把控能力扎实；能借助 AI 工具辅助创意发散、素材生成与动画制作，希望在游戏美术、角色特效或游戏视觉方向持续发展。'
  },

  heroCollage: [
    {
      slot: 'tl',
      tag: 'KV // 崩坏：星穹铁道',
      title: '星轨跃迁 · 限时星际跃迁主题活动',
      desc: '广角环形星港轨道引导强烈透视动势，搭配棱彩能量立方与角色跃动姿态，呈现轻科幻冒险的爽快节奏感。',
      res: '2688 × 1512 px',
      thumb: 'assets/thumb/kv-hsr.jpg',
      full: 'assets/full/kv-hsr.jpg'
    },
    {
      slot: 'tr',
      tag: 'KV // 重返未来：1999',
      title: '千灯岁华 · 新春灯会主题活动',
      desc: '融合现代潮酷角色与江南古街灯会、醒狮、布老虎、游鱼等民俗符号，复古暖金夕阳色调与烟花交织出独特的新春电影质感。',
      res: '2720 × 1530 px',
      thumb: 'assets/thumb/kv-reverse1999.jpg',
      full: 'assets/full/kv-reverse1999.jpg'
    },
    {
      slot: 'mr',
      tag: 'KV // 绝区零 · 狂想派对',
      title: '狂想派对 · 妄想天使限时音浪狂欢',
      desc: '融合潮玩波普贴纸、荧光渐变音浪与复古黑胶 DJ 台元素，字效轮廓张扬活泼，极富街头潮流二次元冲击力。',
      res: '2688 × 1512 px',
      thumb: 'assets/thumb/kv-zzz.jpg',
      full: 'assets/full/kv-zzz.jpg'
    },
    {
      slot: 'bl',
      tag: 'KV // 鸣潮 · 丹青入漆',
      title: '丹青入漆 · 非遗大漆特别企划',
      desc: '水墨丹青与炽金流火在画卷中交汇碰撞，书法飞白标题结合朱红印章落款，突出传统非遗大漆的流动质感与二次元角色张力。',
      res: '2688 × 1512 px',
      thumb: 'assets/thumb/kv-wuthering.jpg',
      full: 'assets/full/kv-wuthering.jpg'
    }
  ],

  uiProjects: [
    {
      id: 'starverse',
      badge: '01-A // 二次元潮酷科幻 · 回合制 RPG',
      badgeAccent: 'gold',
      themeClass: 'theme-starverse',
      title: '星轨幻境',
      subtitle: 'STARVERSE // INTERFACE ARCHITECTURE',
      desc: '以高饱和电光紫、裂变黄与星穹蓝为主调，结合锐角斜切容器（Slash-Cut HUD）与波普高对比排版，打造强节奏感的穿梭星域交互体验。覆盖世界观情绪板、配色字体规范、登录加载及全套养成抽卡界面。',
      colors: ['#FED140', '#5842CB', '#36BDF5', '#BDD2FC', '#2C2B42'],
      fonts: ['吉页颜黑体简', '思源黑体', 'Colonna MT'],
      columns: 3,
      boards: [
        {
          id: 'starverse-01',
          thumb: 'assets/thumb/starverse-01.jpg',
          full: 'assets/full/starverse-01.jpg',
          tag: 'SPEC & MOOD',
          title: 'BOARD 01 · 世界观 / 情绪板 / 规范',
          desc: '01 世界观故事 · 02 情绪板参考 · 03 色彩体系与中英字体规范',
          res: '3508 × 4961 px'
        },
        {
          id: 'starverse-02',
          thumb: 'assets/thumb/starverse-02.jpg',
          full: 'assets/full/starverse-02.jpg',
          tag: 'ENTRY FLOW',
          featured: true,
          title: 'BOARD 02 · 登录与星海序章加载',
          desc: '04 界面展示总览 · 星轨幻境登录入口 · Chapter 01 加载界面',
          res: '3508 × 5993 px'
        },
        {
          id: 'starverse-03',
          thumb: 'assets/thumb/starverse-03.jpg',
          full: 'assets/full/starverse-03.jpg',
          tag: 'CORE HUD',
          title: 'BOARD 03 · 核心系统界面与控件',
          desc: '主页大厅 · 角色信息（星澜） · 图鉴（SSR 凌空） · 裂隙突袭活动 · 控件规范',
          res: '3508 × 7697 px'
        }
      ]
    },
    {
      id: 'crimson-court',
      badge: '01-B // 复古哥特英伦学院 · 叙事策略 RPG',
      badgeAccent: 'crimson',
      themeClass: 'theme-crimson',
      title: '绯庭夜行录',
      subtitle: 'NOCTURNE OF THE CRIMSON COURT // UI SYSTEM',
      desc: '以深绯、黑曜与琥珀鎏金构建沉浸式复古英伦学院哥特氛围，点缀象牙白与神秘紫罗兰。结合星盘刻度、雕花线框与中宋衬线排版，完整搭建从世界观规范、主页大厅、活动招募到角色编队、详情与全套效果控件的统一视觉体系。',
      colors: ['#42171E', '#191312', '#CAA266', '#9D7B48', '#E6DBC6', '#614887'],
      fonts: ['华文中宋', '腾祥铭宋简-W11'],
      columns: 2,
      boards: [
        {
          id: 'crimson-01',
          thumb: 'assets/thumb/crimson-01.jpg',
          full: 'assets/full/crimson-01.jpg',
          tag: 'WORLD & LOBBY',
          title: 'BOARD 01 · 世界观 / 设计规范 / 游戏主页',
          desc: '复古英伦学院世界观 · 深绯琥珀金色彩与字体规范 · 沉浸式书库大厅主页',
          res: '3508 × 5993 px'
        },
        {
          id: 'crimson-02',
          thumb: 'assets/thumb/crimson-02.jpg',
          full: 'assets/full/crimson-02.jpg',
          tag: 'SYSTEM & WIDGETS',
          featured: true,
          title: 'BOARD 02 · 活动招募 / 编队详情 / 效果控件',
          desc: '「霜绯长夜」活动页 · 「绯灯映雪」招募页 · 角色编队与详细档案 · 全套鎏金交互控件',
          res: '3508 × 7697 px'
        }
      ]
    }
  ],

  campaigns: [
    {
      id: 'zzz-nitro-beat',
      code: '02-A',
      game: '绝区零 ZENLESS ZONE ZERO',
      pill: '商业化活动长图',
      pillTheme: 'gold',
      title: '燃油音浪夜 · 第六街黑胶狂欢季',
      subtitle: 'ZENLESS ZONE ZERO // NITRO BEAT 2026',
      desc: '全长 6,620 px 的潮酷霓虹街头风商业化运营长图与双列平铺拆解。以黑胶荧光黄、炽烈橘与赛博粉青构筑高辨识度新艾利都派对氛围，串联 S 级柏妮思返场主视觉、5.3 折特惠礼盒阶梯、累充邦布满赠进度条及三大限时玩法模块，兼顾强商业转化与潮流冲击力。',
      specs: {
        longRes: '1500 × 6620',
        spreadRes: '9373 × 10208',
        tone: '荧光黄橘 · 潮酷街头'
      },
      spread: {
        thumb: 'assets/thumb/zzz-spread.jpg?v=10',
        full: 'assets/full/zzz-spread.jpg?v=10',
        res: '横版拆解图 · 9373 × 10208',
        label: '横版双列平铺拆解'
      },
      long: {
        view: 'assets/full/zzz-long.jpg?v=10',
        full: 'assets/full/zzz-long.jpg?v=10',
        res: '竖版原图 · 1500 × 6620',
        label: '竖版高清原图'
      }
    },
    {
      id: 'hok-shanhe-ruhua',
      code: '02-B',
      game: '王者荣耀 HONOR OF KINGS',
      pill: '国风文创长图',
      pillTheme: 'jade',
      title: '山河入画 · 丹青非遗国风文创季',
      subtitle: 'HONOR OF KINGS // CULTURAL HERITAGE · 2026',
      desc: '全长 9,818 px 的大美中华丹青非遗国风运营长图与双列平铺拆解。以青绿黛墨、宣纸暖白与朱红鎏金构建千里江山画卷，完整串联青绿惊鸿主视觉、雅集三重礼遇（6元启匣/满赠折扇/满减返印）、李白·诗剑行等八大非遗国风名作陈列及四步入画七日签到玩法，古韵疏朗且层级清晰。',
      specs: {
        longRes: '1500 × 9818',
        spreadRes: '9369 × 15172',
        tone: '青绿黛墨 · 宣白朱印'
      },
      spread: {
        thumb: 'assets/thumb/hok-spread.jpg?v=11',
        full: 'assets/full/hok-spread.jpg?v=11',
        res: '横版拆解图 · 9369 × 15172',
        label: '横版双列平铺拆解'
      },
      long: {
        view: 'assets/full/hok-long.jpg?v=11',
        full: 'assets/full/hok-long.jpg?v=11',
        res: '竖版原图 · 1500 × 9818',
        label: '竖版无损原图'
      }
    },
    {
      id: 'lol-spirit-blossom',
      code: '02-C',
      game: '英雄联盟 LEAGUE OF LEGENDS',
      pill: '版本活动长图',
      pillTheme: 'magenta',
      title: '绽灵花宴 · 灵魂莲华典藏运营季',
      subtitle: 'SPIRIT BLOSSOM // A BLOSSOMING FEAST 2026',
      desc: '全长 13,052 px 的灵界主题运营落地长图与三栏平铺拆解总览。通过午夜幽蓝与樱绯烫金的强氛围过渡，串联首绽特惠、18 款典藏绘卷、专属灵蝶边框与实体镭射特典，兼顾长链路转化节奏与东方幻梦美学。',
      specs: {
        longRes: '1500 × 13052',
        spreadRes: '14060 × 13970',
        tone: '幽夜樱绯 · 鎏金徽章'
      },
      spread: {
        thumb: 'assets/thumb/lol-spread.jpg',
        full: 'assets/full/lol-spread.jpg',
        res: '横版拆解图 · 14060 × 13970',
        label: '横版三列平铺拆解'
      },
      long: {
        view: 'assets/thumb/lol-long-view.jpg',
        full: 'assets/full/lol-long.jpg',
        res: '竖版长图 · 1500 × 13052',
        label: '竖版沉浸长图'
      }
    },
    {
      id: 'valorant-rift-vanguard',
      code: '02-D',
      game: '无畏契约 VALORANT ESPORTS',
      pill: '电竞赛事长图',
      pillTheme: 'flame',
      title: '裂隙锋芒杯 · 2026 赛事活动长图',
      subtitle: 'RIFT VANGUARD INVITATIONAL // SEASON 2026',
      desc: '高信息密度与高冲击力兼备的电竞赛事专题页。用炽烈锋芒红、霓虹金橙与极简灰白卡片穿插节奏，将复杂赛历、20 万奖金池、乱斗定级与双败淘汰树可视化拆解，配合双栏横版总览展示全局视觉骨架。',
      specs: {
        longRes: '1500 × 10846',
        spreadRes: '9373 × 17038',
        tone: '炽红机能 · 战术锐角'
      },
      spread: {
        thumb: 'assets/thumb/val-spread.jpg',
        full: 'assets/full/val-spread.jpg',
        res: '横版拆解图 · 9373 × 17038',
        label: '横版双列平铺拆解'
      },
      long: {
        view: 'assets/thumb/val-long-view.jpg',
        full: 'assets/full/val-long.jpg',
        res: '竖版长图 · 1500 × 10846',
        label: '竖版沉浸长图'
      }
    }
  ],

  kvCategories: [
    { id: 'all', label: '全部 KV' },
    { id: 'oriental', label: '国风美学' },
    { id: 'scifi', label: '科幻次元' },
    { id: 'party', label: '潮趣派对' },
    { id: 'festival', label: '节庆贺岁' }
  ],

  // Ordered deliberately for maximum visual rhythm in "全部 KV" (1 Spotlight + 2 Duo + 3 Trio + 1 Reversed Spotlight + 2 + 2 + 2 = 13!)
  keyVisuals: [
    {
      id: 'kv-wuthering',
      category: 'oriental',
      categoryLabel: '国风美学',
      tagMeta: '国风美学 · 10/24',
      game: '鸣潮 WUTHERING WAVES',
      title: '丹青入漆',
      subtitle: '非遗大漆特别企划 · LACQUER & INK',
      desc: '水墨丹青与炽金流火在画卷中交汇碰撞，书法飞白标题结合朱红印章落款，突出传统非遗大漆的流动质感与二次元角色张力。',
      res: '2688 × 1512',
      thumb: 'assets/thumb/kv-wuthering.jpg',
      full: 'assets/full/kv-wuthering.jpg'
    },
    {
      id: 'kv-hsr',
      category: 'scifi',
      categoryLabel: '科幻次元',
      tagMeta: '科幻次元 · 07.18 - 08.24',
      game: '崩坏：星穹铁道 HONKAI: STAR RAIL',
      title: '星轨跃迁',
      subtitle: '限时星际跃迁主题活动 · ASTRAL HYPER-DRIFT',
      desc: '广角环形星港轨道引导强烈透视动势，搭配棱彩能量立方与角色跃动姿态，呈现轻科幻冒险的爽快节奏感。',
      res: '2688 × 1512',
      thumb: 'assets/thumb/kv-hsr.jpg',
      full: 'assets/full/kv-hsr.jpg'
    },
    {
      id: 'kv-bluearchive',
      category: 'scifi',
      categoryLabel: '科幻次元',
      tagMeta: '科幻次元 · 07/18 - 08/08',
      game: '蔚蓝档案 BLUE ARCHIVE',
      title: '棱镜超频',
      subtitle: '千禧年科技主题活动 · PRISM OVERCLOCK',
      desc: '明快清透的蓝白机能风配色结合棱镜折射光束，以对角线火力射线串联三名角色视觉焦点，突出青春赛博学院调性。',
      res: '2688 × 1512',
      thumb: 'assets/thumb/kv-bluearchive.jpg',
      full: 'assets/full/kv-bluearchive.jpg'
    },
    {
      id: 'kv-zzz',
      category: 'party',
      categoryLabel: '潮趣派对',
      tagMeta: '潮趣派对 · SOUNDWAVE',
      game: '绝区零 ZENLESS ZONE ZERO',
      title: '狂想派对',
      subtitle: '妄想天使 · 限时音浪狂欢 PARTY!',
      desc: '融合潮玩波普贴纸、荧光渐变音浪与复古黑胶 DJ 台元素，字效轮廓张扬活泼，极富街头潮流二次元冲击力。',
      res: '2688 × 1512',
      thumb: 'assets/thumb/kv-zzz.jpg',
      full: 'assets/full/kv-zzz.jpg'
    },
    {
      id: 'kv-miku',
      category: 'party',
      categoryLabel: '潮趣派对',
      tagMeta: '潮趣派对 · WONDERLAND',
      game: '初音未来：缤纷舞台！ PROJECT SEKAI',
      title: '星光奇幻派对',
      subtitle: '限时派对庆典开启 · COLORFUL STAGE',
      desc: '糖果游乐园穹顶构建童话舞台对称视觉，彩带礼炮与跳跃姿态将庆典欢快情绪推向高潮，主标立体层次明晰。',
      res: '2688 × 1512',
      thumb: 'assets/thumb/kv-miku.jpg',
      full: 'assets/full/kv-miku.jpg'
    },
    {
      id: 'kv-jcc',
      category: 'party',
      categoryLabel: '潮趣派对',
      tagMeta: '潮趣派对 · SWEET',
      game: '金铲铲之战 GOLDEN SPATULA',
      title: '一铲开甜 · 甜蜜奇遇大作战',
      subtitle: '甜蜜派对限时开启 · SWEET ADVENTURE',
      desc: '将标志性六边形棋盘创意转化为奶油蛋糕浮岛，环绕马卡龙、珍珠奶茶与金色大铲，色彩香甜治愈、吸睛讨喜。',
      res: '2688 × 1512',
      thumb: 'assets/thumb/kv-jcc.jpg',
      full: 'assets/full/kv-jcc.jpg'
    },
    {
      id: 'kv-reverse1999',
      category: 'festival',
      categoryLabel: '节庆贺岁',
      tagMeta: '节庆贺岁 · 01/29 - 02/19',
      game: '重返未来：1999 REVERSE: 1999',
      title: '千灯岁华',
      subtitle: '新春灯会主题活动 · LANTERNS OF THE GOLDEN SPRING',
      desc: '融合现代潮酷角色与江南古街灯会、醒狮、布老虎、游鱼等民俗符号，复古暖金夕阳色调与烟花交织出独特的新春电影质感。',
      res: '2720 × 1530',
      thumb: 'assets/thumb/kv-reverse1999.jpg',
      full: 'assets/full/kv-reverse1999.jpg'
    },
    {
      id: 'kv-hok',
      category: 'oriental',
      categoryLabel: '国风美学',
      tagMeta: '国风美学 · 12TH ANNIV',
      game: '王者荣耀 HONOR OF KINGS',
      title: '长风一纪',
      subtitle: '2027 十二周年 · 十二载长风，共赴下一程山海',
      desc: '逆光云海与仙山石阶构图强化史诗纵深感，以金色笔触主标压阵，凸显英雄集结共赴山海的周年荣耀仪式感。',
      res: '2688 × 1512',
      thumb: 'assets/thumb/kv-hok.jpg',
      full: 'assets/full/kv-hok.jpg'
    },
    {
      id: 'kv-genshin',
      category: 'oriental',
      categoryLabel: '国风美学',
      tagMeta: '国风美学 · LANTERN RITE',
      game: '原神 GENSHIN IMPACT',
      title: '流灯映华宵',
      subtitle: '全新海灯节主题活动 · RADIANT NIGHT',
      desc: '暖金霄灯与深蓝夜空形成高反差冷暖光影，雕花飞檐前景框定视角，细腻烘托璃月佳节团聚的温暖叙事氛围。',
      res: '2688 × 1512',
      thumb: 'assets/thumb/kv-genshin.jpg',
      full: 'assets/full/kv-genshin.jpg'
    },
    {
      id: 'kv-cf1',
      category: 'scifi',
      categoryLabel: '科幻次元',
      tagMeta: '科幻次元 · 12.24',
      game: '穿越火线 CROSSFIRE',
      title: '雷神破晓 · 太空轨道方案',
      subtitle: '全新科幻模式 · NEW SCI-FI MODE',
      desc: '轨道巨构背景搭配巨型机甲与高空索降特工，强化近中远三层空间景深与金属冷冽光影，呈现大片级 FPS 版本主视觉。',
      res: '1344 × 756',
      thumb: 'assets/thumb/kv-cf1.jpg',
      full: 'assets/full/kv-cf1.jpg'
    },
    {
      id: 'kv-cf2',
      category: 'scifi',
      categoryLabel: '科幻次元',
      tagMeta: '科幻次元 · CHALLENGE',
      game: '穿越火线 CROSSFIRE',
      title: '雷神破晓 · 机甲挑战模式',
      subtitle: '全新科幻挑战模式 · THUNDER DAWN',
      desc: '聚焦街头近距火力交锋，通过枪口焰火、飞溅碎石与重装机甲压迫感，打造强打击反馈与沉浸临场感的版本海报。',
      res: '2720 × 1530',
      thumb: 'assets/thumb/kv-cf2.jpg',
      full: 'assets/full/kv-cf2.jpg'
    },
    {
      id: 'kv-naruto',
      category: 'festival',
      categoryLabel: '节庆贺岁',
      tagMeta: '节庆贺岁 · 新春企划',
      game: '火影忍者 NARUTO MOBILE',
      title: '炽焰鸣春',
      subtitle: '新春特别策划 · 万家灯火映木叶',
      desc: '第七班身着中式贺岁华服跃上木叶屋檐，醒狮爆竹、雷切电光与炽焰书法字效相互辉映，兼具热血动作感与浓郁年味。',
      res: '2688 × 1512',
      thumb: 'assets/thumb/kv-naruto.jpg',
      full: 'assets/full/kv-naruto.jpg'
    },
    {
      id: 'kv-onmyoji',
      category: 'festival',
      categoryLabel: '节庆贺岁',
      tagMeta: '节庆贺岁 · 二月十日',
      game: '阴阳师 ONMYOJI',
      title: '缘结千灯 · 喜乐平安',
      subtitle: '新春庆典 · 良缘贺岁',
      desc: '创新采用斜切双画幅叙事排版：上层神明踏月织缘、下层平安京夜市红灯热闹喧腾，朱红鎏金配比极具品牌辨识度。',
      res: '3840 × 2160',
      thumb: 'assets/thumb/kv-onmyoji.jpg',
      full: 'assets/full/kv-onmyoji.jpg'
    }
  ],

  minigames: [
    {
      id: 'frog-nest',
      code: '04-01',
      name: '蛙巢保卫战',
      en: 'FROG NEST DEFENSE',
      accent: '#FF6B2B',
      status: 'launched',
      statusText: '已上线 · 微信小游戏',
      wechatLink: '#小程序://蛙巢保卫战/tBZI8hFxwvxrzQo',
      genre: 'Q版塔防 / 城堡养成',
      style: '粗描边卡通手绘',
      role: '游戏全套 UI / 场景地图 / 建筑升级演变 / 图标系统',
      desc: '轻松爽快的青蛙城堡守卫塔防微信小游戏。整体采用高辨识度粗描边卡通手绘风格，明快色彩与高对比功能按钮兼顾小屏阅读效率；独立落地主城阶梯升级外观、经典草地/长海滩战斗地图、天赋树、怪物图鉴详情、排行榜及全套新手指引视觉。',
      cover: 'assets/minigames/frog-nest/thumb/01.jpg',
      screens: [
        { num: '01', label: '主界面 · 蛙巢大厅' },
        { num: '02', label: '核心战斗场景' },
        { num: '03', label: '地图 · 经典草地' },
        { num: '04', label: '地图 · 长海滩场景' },
        { num: '05', label: '主城状态 · 升级中' },
        { num: '06', label: '主城状态 · 最高级' },
        { num: '07', label: '天赋树养成界面' },
        { num: '08', label: '怪物与单位图鉴' },
        { num: '09', label: '图鉴详细属性弹窗' },
        { num: '10', label: '战力排行榜界面' },
        { num: '11', label: '新手指引界面' },
        { num: '12', label: '新手指引实战教学' }
      ]
    },
    {
      id: 'mosquito-frog',
      code: '04-02',
      name: '蚊子归我蛙',
      en: 'MOSQUITO BELONGS TO FROG',
      accent: '#22D3EE',
      status: 'launched',
      statusText: '已上线 · 微信小游戏',
      wechatLink: '#小程序://蚊子归我蛙/v2Zs30pBAEAPSSJ',
      genre: '休闲养成 / 挂机捕虫',
      style: '3D 软萌粘土质感',
      role: '主视觉与角色渲染 / 全套系统 UI / 庭院装扮 / 引导流程',
      desc: '以软萌 3D 粘土质感小青蛙为主角的休闲养成与打蚊子微信小游戏。打造清新治愈的池塘森林光影氛围，完整设计加载页、多阶段主界面反馈、庭院装修系统、蛙蛙升级、挂机气泡收益、成就勋章墙、战斗原型及长包引导流程。',
      cover: 'assets/minigames/mosquito-frog/thumb/01.jpg',
      screens: [
        { num: '01', label: '主界面 · 养护提示态' },
        { num: '02', label: '游戏载入封面' },
        { num: '03', label: '核心战斗原型画面' },
        { num: '04', label: '庭院装修装扮系统' },
        { num: '05', label: '主界面 · 成长阶段 II' },
        { num: '06', label: '主界面 · 成长阶段 III' },
        { num: '07', label: '主界面 · 成长阶段 IV' },
        { num: '08', label: '成就系统界面' },
        { num: '09', label: '蛙蛙升级面板' },
        { num: '10', label: '挂机收益弹窗' },
        { num: '11', label: '挂机气泡交互态' },
        { num: '12', label: '长包引导流程界面' }
      ]
    },
    {
      id: 'bubble-pop',
      code: '04-03',
      name: '泡泡碎碎乐',
      en: 'BUBBLE POP WONDERLAND',
      accent: '#FF2E88',
      status: 'launched',
      statusText: '已上线 · 微信小游戏',
      wechatLink: '#小程序://泡泡碎碎乐/HDgMFnkdwycGZmK',
      genre: '休闲消除 / 关卡闯关',
      style: '梦幻糖果 3D 玻璃质感',
      role: '云端场景主界面 / 消除战斗 UI / 商业化弹窗 / 配套 Spine 引导动效',
      desc: '高颜值马卡龙糖果云端主题休闲消除微信小游戏。运用通透虹彩泡泡、玻璃滑道与立体软糖材质提升轻度消除游戏的精致度，完成云端地图主界面、战斗棋盘、闯关成功庆祝弹窗、新手教程、步数增加及商业化新手礼包全套视觉（同步配套第五部分 Spine 引导角色与泡泡爆裂特效）。',
      cover: 'assets/minigames/bubble-pop/thumb/01.jpg',
      screens: [
        { num: '01', label: '云端主界面地图' },
        { num: '02', label: '泡泡消除战斗界面' },
        { num: '03', label: '闯关成功结算弹窗' },
        { num: '04', label: '新手引导教程界面' },
        { num: '05', label: '新手特惠礼包弹窗' },
        { num: '06', label: '步数增加道具弹窗' }
      ]
    },
    {
      id: 'rabbit-farm',
      code: '04-04',
      name: '小兔农家乐',
      en: 'BUNNY FARMHOUSE TYCOON',
      accent: '#FFD026',
      status: 'art-complete',
      statusText: '美术全案完结 · 暂未上线',
      wechatLink: '',
      genre: '模拟经营 / 田园种菜烹饪',
      style: '治愈系手绘等距视角',
      role: '等距农庄场景 / 角色立绘 / 全套经营弹窗 UI / 新手流程',
      desc: '温馨治愈的手绘等距视角（Isometric）模拟经营农家乐小游戏。以暖木、奶油米黄与新鲜蔬果配色营造轻松减压的田园体验，美术资产已全部交付完结，涵盖农田与建筑配件升级体系、外卖送菜倒计时界面、Q版动物厨师立绘、食谱学堂教学及多步新手引导。',
      cover: 'assets/minigames/rabbit-farm/thumb/01.jpg',
      screens: [
        { num: '01', label: '田地升级经营弹窗' },
        { num: '02', label: '田地与建筑配件升级' },
        { num: '03', label: '外卖送菜时间显示' },
        { num: '04', label: '外卖订单系统界面' },
        { num: '05', label: 'Q版厨师角色界面' },
        { num: '06', label: '食谱学堂主界面' },
        { num: '07', label: '食谱学堂 · 教学步 01' },
        { num: '08', label: '食谱学堂 · 教学步 02' },
        { num: '09', label: '食谱学堂 · 教学步 03' },
        { num: '10', label: '新手引导 · 流程 A' },
        { num: '11', label: '新手引导 · 流程 B' },
        { num: '12', label: '新手引导 · 流程 C' }
      ]
    },
    {
      id: 'factory-line',
      code: '04-05',
      name: '零食传送大作战',
      en: 'SNACK CONVEYOR RUSH',
      accent: '#A855F7',
      status: 'art-complete',
      statusText: '美术全案完结 · 暂未上线',
      wechatLink: '',
      genre: '萌宠模拟 / 流水线益智',
      style: '日系扁平手绘卡通',
      role: '角色与流水线场景 / 加载主界面 / 9 套差异化关卡主题美术',
      desc: '以呆萌小猫员工运营零食打包工厂为核心玩法的流水线益智小游戏。笔触干净明快、色彩识别度极佳，完整产出主界面、双版加载页以及从基础轨道到多主题进阶关卡共 9 套差异化场景视觉资产，美术全案均已落地完结。',
      cover: 'assets/minigames/factory-line/thumb/01.jpg',
      screens: [
        { num: '01', label: '工厂主界面 · 萌猫流水线' },
        { num: '02', label: '品牌加载页 · 版本 I' },
        { num: '03', label: '品牌加载页 · 版本 II' },
        { num: '04', label: '关卡主题 01 · 基础轨道' },
        { num: '05', label: '关卡主题 02' },
        { num: '06', label: '关卡主题 03' },
        { num: '07', label: '关卡主题 04' },
        { num: '08', label: '关卡主题 05' },
        { num: '09', label: '关卡主题 06' },
        { num: '10', label: '关卡主题 07' },
        { num: '11', label: '关卡主题 09' },
        { num: '12', label: '关卡主题 10' }
      ]
    }
  ]
};
