
    // =========================================================================
    // OFFLINE ICON RENDERER (Zero-CDN Lucide SVG replacement)
    // =========================================================================
    const LUCIDE_PATHS = {
      "search": '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
      "heart": '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
      "shopping-bag": '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
      "menu": '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
      "check": '<path d="M20 6 9 17l-5-5"/>',
      "chevron-left": '<path d="m15 18-6-6 6-6"/>',
      "chevron-right": '<path d="m9 18 6-6-6-6"/>',
      "refresh-cw": '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
      "sparkles": '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
      "bell": '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
      "arrow-up": '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
      "scroll-text": '<path d="M15 12h-5"/><path d="M15 8h-5"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/><path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"/>'
    };

    window.lucide = {
      createIcons() {
        document.querySelectorAll("i[data-lucide]").forEach((el) => {
          const name = el.getAttribute("data-lucide");
          const paths = LUCIDE_PATHS[name];
          if (!paths) return;
          const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
          svg.setAttribute("viewBox", "0 0 24 24");
          svg.setAttribute("fill", el.classList.contains("fill-current") ? "currentColor" : "none");
          svg.setAttribute("stroke", "currentColor");
          svg.setAttribute("stroke-width", "2");
          svg.setAttribute("stroke-linecap", "round");
          svg.setAttribute("stroke-linejoin", "round");
          svg.setAttribute("class", el.getAttribute("class") || "w-5 h-5");
          svg.setAttribute("aria-hidden", "true");
          svg.innerHTML = paths;
          el.replaceWith(svg);
        });
      }
    };

    // =========================================================================
    // OFFLINE CANVAS CONFETTI ENGINE (Zero-CDN replacement)
    // =========================================================================
    window.confetti = function(opts = {}) {
      const count = opts.particleCount || 70;
      const spread = (opts.spread || 70) * (Math.PI / 180);
      const originY = (opts.origin && opts.origin.y != null) ? opts.origin.y : 0.6;
      const originX = (opts.origin && opts.origin.x != null) ? opts.origin.x : 0.5;
      const colors = opts.colors || ['#E60012', '#FBBF24', '#10B981', '#38BDF8', '#EC4899', '#FFFFFF'];

      let canvas = document.getElementById("__boboConfettiCanvas");
      if (!canvas) {
        canvas = document.createElement("canvas");
        canvas.id = "__boboConfettiCanvas";
        canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999;";
        document.body.appendChild(canvas);
      }
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const ctx = canvas.getContext("2d");

      const particles = [];
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * spread * 1.4;
        const speed = 7 + Math.random() * 11;
        particles.push({
          x: canvas.width * originX,
          y: canvas.height * originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - Math.random() * 3,
          w: 6 + Math.random() * 6,
          h: 4 + Math.random() * 5,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.25,
          color: colors[i % colors.length],
          life: 1
        });
      }

      function frame() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let alive = 0;
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.34;
          p.vx *= 0.985;
          p.rot += p.vrot;
          p.life -= 0.012;
          if (p.life > 0 && p.y < canvas.height + 30) {
            alive++;
            ctx.save();
            ctx.globalAlpha = Math.max(0, p.life);
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();
          }
        }
        if (alive > 0) {
          requestAnimationFrame(frame);
        } else {
          canvas.remove();
        }
      }
      requestAnimationFrame(frame);
    };

    const ASSETS = {
      heroDisplay: "assets/heroDisplay.jpg",
      posterLipsticks: "assets/posterLipsticks.jpg",
      posterMascots: "assets/posterMascots.jpg",
      mascotSanta: "assets/mascotSanta.jpg",
      mascotDeer: "assets/mascotDeer.jpg",
      mascotTurtle: "assets/mascotTurtle.jpg",
      mascotSnowman: "assets/mascotSnowman.jpg",
      mascotElf: "assets/mascotElf.jpg",
      mascotGinger: "assets/mascotGinger.png",
      lip01: "assets/lip01.png",
      lip02: "assets/lip02.png",
      lip03: "assets/lip03.png",
      lip04: "assets/lip04.png",
      lip05: "assets/lip05.png",
      snowcreamShowcase: "assets/snowcreamShowcase.jpg",
      snowcreamPoster1: "assets/snowcreamPoster1.jpg",
      snowcreamPoster2: "assets/snowcreamPoster2.jpg",
      jarTurtle: "assets/jarTurtle.jpg",
      jarSnowman: "assets/jarSnowman.jpg",
      jarSanta: "assets/jarSanta.jpg",
      jarGinger: "assets/jarGinger.jpg",
      jarDeer: "assets/jarDeer.jpg",
      jarElf: "assets/jarElf.jpg",
      soapShowcase: "assets/soapShowcase.jpg",
      soapPoster: "assets/soapPoster.jpg",
      soap01: "assets/soap01.jpg",
      soap02: "assets/soap02.jpg",
      soap03: "assets/soap03.jpg",
      soap04: "assets/soap04.jpg",
      soap05: "assets/soap05.jpg",
      soap06: "assets/soap06.jpg"
    };

    const HERO_SLIDES = [
      {
        tag: "BLIND BOX ONLY · 12.10",
        title: "MERRY WORKMAS<br/>北極加班部盲盒",
        desc: "潤唇膏與雪花膏採盲盒隨機抽取、不開放指定單買；「凍結的嘟嘟鹿皂中皂」改為單賣可挑款，澳門校園四樓走廊獨家販售。",
        ctaText: "PICK NOW · 立即搖盒",
        ctaHref: "#bobo-now",
        img: ASSETS.heroDisplay,
        quickProductId: "p-single"
      },
      {
        tag: "5 REGULAR + 1 SECRET",
        title: "手工潤唇膏盲盒<br/>1/12 純金隱藏款",
        desc: "12.1 mm 專屬設計管身配天然油萃調色膏體，每盒隨機密封出貨，拆開前完全猜不到是不是 24K 純金隱藏款！",
        ctaText: "瀏覽潤唇膏圖鑑",
        ctaHref: "#series-lineup",
        img: ASSETS.posterLipsticks,
        quickProductId: "p-single"
      },
      {
        tag: "WINTER SKINCARE · BLIND BOX",
        title: "手工雪花膏盲盒<br/>6 款透明圓罐隨機抽",
        desc: "極簡透明小圓罐盛裝絲滑綿密雪花膏，蓋面印有 6 隻聖誕加班吉祥物專屬圓形貼紙，全系列僅限盲盒抽選！",
        ctaText: "探索雪花膏圖鑑",
        ctaHref: "#snow-cream-series",
        img: ASSETS.snowcreamShowcase,
        quickProductId: "p-cream-single"
      },
      {
        tag: "NEW · SINGLE SALE 單賣",
        title: "凍結的嘟嘟鹿<br/>手工冰晶皂中皂（單賣）",
        desc: "6 款聖誕變裝嘟嘟鹿封存於晶透圓角甘油皂方塊中，搭配極地冰川雪景展架視覺！無盲盒包裝，現場單賣可直接挑選款式。",
        ctaText: "探索皂中皂專區",
        ctaHref: "#frozen-soap-series",
        img: ASSETS.soapShowcase,
        quickProductId: "p-soap-single"
      }
    ];

    const LIPSTICK_LINEUP = [
      {
        id: "lip-01", series: "lip", code: "01", name: "每晚都鹿", en: "Overtime Reindeer",
        scent: "玫瑰／櫻桃／櫻花（紅色系）", finish: "紅色系 · 鹿角浮雕", odds: "常規款",
        img: ASSETS.lip01, secret: false,
        clue: "搖起來重量偏穩，聞起來隱約有玫瑰、櫻桃與櫻花交織的甜美香氣，像剛跑完通宵雪橇。"
      },
      {
        id: "lip-02", series: "lip", code: "02", name: "凋零的雪", en: "Melting Snowman",
        scent: "百合／茉莉", finish: "珠光白 · 雪花浮雕", odds: "常規款",
        img: ASSETS.lip02, secret: false,
        clue: "採用乳油木果脂絲絨白膏體，帶細膩初雪珠光與清雅百合茉莉花香，溫和百搭。"
      },
      {
        id: "lip-03", series: "lip", code: "03", name: "聖誕狂歡", en: "Santa Crunch Time",
        scent: "玫瑰／櫻桃／櫻花（紅色系）", finish: "紅色系 · 拐杖糖工藝", odds: "常規款",
        img: ASSETS.lip03, secret: false,
        clue: "實驗室 35° 斜向分層灌模大作，紅色系管體散發玫瑰櫻桃櫻花香氣，拆開像聖誕拐杖糖一樣搶眼！"
      },
      {
        id: "lip-04", series: "lip", code: "04", name: "斜眼看人", en: "Side-Eye Elf",
        scent: "菠菜汁／檸檬／抹茶", finish: "天然果綠 · 精靈笑臉管", odds: "常規款",
        img: ASSETS.lip04, secret: false,
        clue: "天然菠菜汁、檸檬與抹茶調配出清新果綠色配搞怪雙眼管身，微酸茶香清爽醒腦！"
      },
      {
        id: "lip-05", series: "lip", code: "05", name: "永遠不累", en: "Caffeinated Gingerbread",
        scent: "玫瑰／櫻桃／櫻花（紅色系）", finish: "紅色系 · 糖霜薑餅管", odds: "常規款",
        img: ASSETS.lip05, secret: false,
        clue: "暖冬顯白紅色系配玫瑰、櫻桃、櫻花果香，就像喝完三杯美式還能笑著加班的薑餅人。"
      },
      {
        id: "lip-06", series: "lip", code: "06", name: "純金隱藏款", en: "GOLDEN SECRET EDITION",
        scent: "蜂蜜柚子香檳", finish: "24K 金橘閃粉 · 雪花隱藏管", odds: "隱藏款 1/12",
        img: null, secret: true,
        clue: "外盒手感特別紮實，據說北極加班部只有年終考績 S+ 才能抽到！"
      }
    ];

    const SNOW_CREAM_LINEUP = [
      {
        id: "sc-1", series: "cream", code: "01", name: "雪龜雪花膏", tag: "MERRY CHRISTMAS",
        scent: "冬日松雪木質調", finish: "冰藍蓋貼 · 清爽保濕 30 g", odds: "隨機款 1/6",
        img: ASSETS.jarTurtle, secret: false,
        clue: "圓罐蓋面帶著清涼冰藍色調，像戴著單片眼鏡的冷靜品管顧問。"
      },
      {
        id: "sc-2", series: "cream", code: "02", name: "求抱抱雪人雪花膏", tag: "WARM HOLIDAY WISHES",
        scent: "牛奶棉花糖香草", finish: "紅白蓋貼 · 軟萌綿密 30 g", odds: "隨機款 1/6",
        img: ASSETS.jarSnowman, secret: false,
        clue: "摸起來盒子暖呼呼的，打開像討抱抱的小雪人一樣療癒乾燥雙手！"
      },
      {
        id: "sc-3", series: "cream", code: "03", name: "聖誕魯蛋叔雪花膏", tag: "SPECIAL HOLIDAY RECIPE",
        scent: "暖冬甜橙肉桂", finish: "經典聖誕 · 深層修護 30 g", odds: "隨機款 1/6",
        img: ASSETS.jarSanta, secret: false,
        clue: "加班部總監親自坐鎮的特調配方，滋潤度滿分專治熬夜乾裂。"
      },
      {
        id: "sc-4", series: "cream", code: "04", name: "魔性薑餅人雪花膏", tag: "SWEETEST CHRISTMAS",
        scent: "焦糖餅乾香草", finish: "薑餅棕邊 · 暖冬護手 30 g", odds: "隨機款 1/6",
        img: ASSETS.jarGinger, secret: false,
        clue: "搖起來隱約散發剛出爐的餅乾香甜味，讓你塗完忍不住露齒笑！"
      },
      {
        id: "sc-5", series: "cream", code: "05", name: "誕我很恆響鹿雪花膏", tag: "HAPPY HOLIDAYS",
        scent: "白桃雪松", finish: "金紅典雅 · 熬夜救星 30 g", odds: "隨機款 1/6",
        img: ASSETS.jarDeer, secret: false,
        clue: "抱著禮物盒的厭世馴鹿坐鎮，專為通宵趕報告的打工人設計。"
      },
      {
        id: "sc-6", series: "cream", code: "06", name: "鬥雞綠精靈雪花膏", tag: "JOY TO THE WORLD",
        scent: "清新森林果香", finish: "森林綠邊 · 清新舒緩 30 g", odds: "隨機款 1/6",
        img: ASSETS.jarElf, secret: false,
        clue: "精靈組長揮動魔法棒封箱款，輕盈不黏膩、好吸收。"
      }
    ];


    const SOAP_LINEUP = [
      {
        id: "soap-01", series: "soap", code: "01", name: "聖誕老人嘟嘟鹿", tag: "SANTA DEER",
        scent: "暖冬甜橙肉桂", finish: "高透甘油方塊 · 紅袍白鬍內皂", odds: "單賣可挑款",
        img: ASSETS.soap01, secret: false,
        clue: "盒內重量最沉穩，據說戴著大紅聖誕帽與金扣腰帶。"
      },
      {
        id: "soap-02", series: "soap", code: "02", name: "冰晶單片鏡嘟嘟鹿", tag: "ICE CRYSTAL",
        scent: "冷冽雪松海鹽", finish: "冰藍透光方塊 · 水晶切面內皂", odds: "單賣可挑款",
        img: ASSETS.soap02, secret: false,
        clue: "整顆散發淡雅冰藍透光感，還戴著金色單片眼鏡超優雅！"
      },
      {
        id: "soap-03", series: "soap", code: "03", name: "雪人嘟嘟鹿", tag: "SNOWMAN DEER",
        scent: "牛奶白茶初雪", finish: "高透甘油方塊 · 蘿蔔鼻雪白內皂", odds: "單賣可挑款",
        img: ASSETS.soap03, secret: false,
        clue: "有著可愛胡蘿蔔鼻子與淺藍圍巾，洗起來像捧著一團軟雪。"
      },
      {
        id: "soap-04", series: "soap", code: "04", name: "綠精靈嘟嘟鹿", tag: "ELF DEER",
        scent: "青蘋果森林香", finish: "高透甘油方塊 · 綠精靈帽內皂", odds: "單賣可挑款",
        img: ASSETS.soap04, secret: false,
        clue: "戴著金色小鈴鐺精靈帽，帶著清新果香陪你洗去疲憊。"
      },
      {
        id: "soap-05", series: "soap", code: "05", name: "薑餅人嘟嘟鹿", tag: "GINGERBREAD",
        scent: "焦糖餅乾香草", finish: "高透甘油方塊 · 白糖霜紅鼻內皂", odds: "單賣可挑款",
        img: ASSETS.soap05, secret: false,
        clue: "餅乾棕色配立體白色糖霜線條與紅鼻子，看起來香甜可口！"
      },
      {
        id: "soap-06", series: "soap", code: "06", name: "加班厭世嘟嘟鹿", tag: "OVERTIME DEER",
        scent: "白桃木質調", finish: "高透甘油方塊 · 綠圍巾禮盒內皂", odds: "單賣可挑款",
        img: ASSETS.soap06, secret: false,
        clue: "抱著紅禮物盒一臉半夜加班的厭世眼神，是本系列人氣搞笑擔當！"
      }
    ];

    // THREE BLIND BOX PRODUCTS (Strictly Blind-Box Only!)
    const PRODUCTS = [
      {
        id: "p-single",
        name: "MERRY WORKMAS 手工潤唇膏盲盒（隨機 1 抽）",
        sub: "BOBO MART · 5 常規 + 1 純金隱藏 (1/12) · 不可指定款式",
        origPrice: 30,
        price: 20,
        category: "blindbox",
        trayMode: "lip",
        badge: "BLIND BOX",
        img: ASSETS.posterLipsticks,
        specs: "淨重 5 g｜12.1 mm 管身｜60×60×95 mm 易撕拉條彩盒｜乳油木果脂＋白蜂蠟天然油萃配方，每個盲盒內有一粒醒神味道糖，讓你可以在聖誕繼續加班工作！全系列隨機出貨、不可指定款式。"
      },
      {
        id: "p-cream-single",
        name: "MERRY WORKMAS 手工雪花膏盲盒（隨機 1 抽）",
        sub: "BOBO MART · 6 款吉祥物透明圓罐 (30 g) · 不可指定款式",
        origPrice: 30,
        price: 20,
        category: "cream",
        trayMode: "cream",
        badge: "BLIND BOX",
        img: ASSETS.snowcreamShowcase,
        specs: "淨重 30 g｜簡約透明螺旋圓罐＋6 款聖誕加班吉祥物圓形蓋貼｜絲滑綿密雪花霜質地，每個盲盒內有一粒醒神味道糖，讓你可以在聖誕繼續加班工作！隨機密封抽出 6 款之一，不可指定款式。"
      },
      {
        id: "p-soap-single",
        name: "MERRY WORKMAS「凍結的嘟嘟鹿」手工皂中皂（單賣）",
        sub: "BOBO MART · 6 款聖誕變裝嘟嘟鹿 (80 g) · 現場單賣可挑選款式",
        origPrice: 30,
        price: 20,
        category: "soap",
        trayMode: null,
        badge: "SINGLE SALE · 單賣",
        img: ASSETS.soapShowcase,
        specs: "淨重 80 g｜晶透圓角甘油外層＋6 款立體聖誕變裝嘟嘟鹿內皂｜溫和植物甘油潔膚，無盲盒包裝、現場單賣可直接挑選款式（每人每件附一粒醒神味道糖，讓你可以在聖誕繼續加班工作！）。"
      }
    ];

    const MASCOTS = [
      {
        id: "m-santa", name: "聖誕魯蛋叔", role: "北極加班部總監",
        quote: "「裂開的不是茶葉蛋殼，是我趕完 12 月業績的髮際線。」",
        bio: "每年 12 月 24 日被迫通宵派禮物的資深主管，表面慈祥，其實口袋裡塞滿了潤唇膏和雪花膏。",
        img: ASSETS.mascotSanta, productId: "p-single", pairedStyle: "03 聖誕狂歡潤唇膏 / 魯蛋叔雪花膏（盲盒隨機）"
      },
      {
        id: "m-deer", name: "誕我很恆響鹿", role: "夜班雪橇快遞員",
        quote: "「黑眼圈不是畫的，是昨晚又被臨時加派三趟北極快遞。」",
        bio: "抱著禮物盒一臉厭世的超級打工人，雖然嘴上抱怨不想上班，但送禮準點率始終保持 100%。",
        img: ASSETS.mascotDeer, productId: "p-single", pairedStyle: "01 每晚都鹿潤唇膏 / 恆響鹿雪花膏 / 凍結的嘟嘟鹿皂中皂（單賣）"
      },
      {
        id: "m-snowman", name: "人型求抱抱雪人", role: "冷氣房實習生",
        quote: "「我快融化了，現在急需一個擁抱跟一罐綿密滋潤的雪花膏！」",
        bio: "頂著冰藍小皇冠、隨時張開雙手討抱抱的軟萌實習生，最怕實驗室水浴鍋溫度太高。",
        img: ASSETS.mascotSnowman, productId: "p-cream-single", pairedStyle: "02 凋零的雪潤唇膏 / 雪人雪花膏（盲盒隨機）"
      },
      {
        id: "m-turtle", name: "雪龜", role: "慢半拍品管顧問",
        quote: "「急什麼？乳油木果脂急凍 30 分鐘才不會起沙。」",
        bio: "戴著單片眼鏡的冰晶龜殼老紳士，專門負責監督化學實驗室的溫控與脫模品管，是全隊最穩重的存在。",
        img: ASSETS.mascotTurtle, productId: "p-cream-single", pairedStyle: "冰藍雪龜雪花膏（盲盒隨機）"
      },
      {
        id: "m-elf", name: "鬥雞綠精靈", role: "禮物包裝組組長",
        quote: "「誰再催進度，我就用魔法棒把他的盲盒全封進鋁箔袋！」",
        bio: "手持木魔杖、眼神魔性又愛吐舌頭的精靈組長，每天負責把盲盒貼滿標籤並隨機封箱。",
        img: ASSETS.mascotElf, productId: "p-single", pairedStyle: "04 斜眼看人潤唇膏 / 綠精靈雪花膏（盲盒隨機）"
      },
      {
        id: "m-ginger", name: "魔性小畫家薑餅人", role: "通宵美編擔當",
        quote: "「改到第 8 版海報我依然面帶微笑（真的沒瘋）。」",
        bio: "靠高濃度咖啡因維持招牌大牙齒笑容的靈魂畫手，只要不烤焦就能繼續畫圖。",
        img: ASSETS.mascotGinger, productId: "p-cream-single", pairedStyle: "05 永遠不累潤唇膏 / 薑餅人雪花膏（盲盒隨機）"
      }
    ];

    const state = {
      heroIndex: 0,
      activeCategory: "all",
      activeMascotId: MASCOTS[0].id,
      trayMode: "lip", // "lip" | "cream"
      cart: [],
      wishlist: [],
      tray: [],
      selectedBoxIdx: null,
      unboxed: []
    };

    function showToast(msg) {
      const el = document.getElementById("toast");
      if (!el) return;
      clearTimeout(el._hideTimer);
      clearTimeout(el._removeTimer);
      el.textContent = msg;
      el.classList.remove("hidden", "is-shown");
      void el.offsetWidth;
      el.classList.add("is-shown");
      el._hideTimer = setTimeout(() => {
        el.classList.remove("is-shown");
        el._removeTimer = setTimeout(() => {
          el.classList.add("hidden");
        }, 440);
      }, 2200);
    }

    function escapeHtml(str) {
      return String(str == null ? "" : str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    function refreshIcons() {
      if (window.lucide && typeof window.lucide.createIcons === "function") {
        window.lucide.createIcons();
      }
    }

    function renderHero(animate = false) {
      const container = document.getElementById("heroContainer");
      const applySlide = () => {
        const s = HERO_SLIDES[state.heroIndex];
        document.getElementById("heroTag").textContent = s.tag;
        document.getElementById("heroTitle").innerHTML = s.title;
        document.getElementById("heroDesc").textContent = s.desc;
        const cta = document.getElementById("heroPrimaryCta");
        cta.textContent = s.ctaText;
        cta.href = s.ctaHref;
        document.getElementById("heroImg").src = s.img;
        const qBtn = document.getElementById("heroQuickAddBtn");
        if (qBtn) {
          const prod = PRODUCTS.find(p => p.id === s.quickProductId) || PRODUCTS[0];
          qBtn.textContent = `隨機抽 1 盒 MOP$${prod.price}`;
          qBtn.dataset.pid = prod.id;
        }

        const dots = document.getElementById("heroDots");
        dots.innerHTML = HERO_SLIDES.map((_, i) => `
          <button type="button" data-slide="${i}" aria-label="Slide ${i + 1}" class="h-2 rounded-full transition-all ${i === state.heroIndex ? 'w-7 bobo-red' : 'w-2 bg-neutral-400/70 hover:bg-neutral-600'}"></button>
        `).join("");
        dots.querySelectorAll("button").forEach(btn => {
          btn.addEventListener("click", () => {
            if (state.heroIndex === Number(btn.dataset.slide)) return;
            state.heroIndex = Number(btn.dataset.slide);
            renderHero(true);
          });
        });
      };

      if (animate && container) {
        clearTimeout(renderHero._timer);
        container.classList.add("is-switching");
        renderHero._timer = setTimeout(() => {
          applySlide();
          window.requestAnimationFrame(() => {
            container.classList.remove("is-switching");
          });
        }, 180);
      } else {
        applySlide();
      }
    }

    function switchTrayMode(mode, shouldScroll = false) {
      const safeMode = mode === "cream" ? "cream" : "lip";
      state.trayMode = safeMode;
      const activeCls = "px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider bobo-red text-white shadow transition-all";
      const idleCls = "px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-white/10 text-indigo-100 hover:bg-white/20 transition-all";
      const lipBtn = document.getElementById("trayModeLipBtn");
      const creamBtn = document.getElementById("trayModeCreamBtn");
      if (lipBtn) lipBtn.className = safeMode === "lip" ? activeCls : idleCls;
      if (creamBtn) creamBtn.className = safeMode === "cream" ? activeCls : idleCls;

      const lipProd = PRODUCTS.find(p => p.id === "p-single") || { origPrice: 30, price: 20 };
      const creamProd = PRODUCTS.find(p => p.id === "p-cream-single") || { origPrice: 30, price: 20 };
      const activeProd = safeMode === "lip" ? lipProd : creamProd;
      const origP = activeProd.origPrice || 30;
      const curP = activeProd.price;

      if (safeMode === "lip") {
        document.getElementById("trayHeaderTitle").textContent = "MERRY WORKMAS 潤唇膏 · 12-BOX TRAY";
      } else {
        document.getElementById("trayHeaderTitle").textContent = "MERRY WORKMAS 雪花膏 · 12-BOX TRAY";
      }
      document.getElementById("trayHeaderPrice").innerHTML = `<del class="price-orig">MOP$${origP}</del> 現價優惠 MOP$${curP.toFixed(2)} / PICK`;
      document.getElementById("stagePriceLabel").innerHTML = `<del class="price-orig">MOP$${origP}</del> <span class="text-bobo-red font-black">現價優惠 MOP$${curP.toFixed(2)}</span>`;
      initTray();
      if (shouldScroll) {
        document.getElementById("bobo-now").scrollIntoView({ behavior: "smooth" });
      }
    }

    function initTray() {
      let pool = [];
      if (state.trayMode === "lip") {
        pool = [
          LIPSTICK_LINEUP[0], LIPSTICK_LINEUP[0],
          LIPSTICK_LINEUP[1], LIPSTICK_LINEUP[1],
          LIPSTICK_LINEUP[2], LIPSTICK_LINEUP[2],
          LIPSTICK_LINEUP[3], LIPSTICK_LINEUP[3],
          LIPSTICK_LINEUP[4], LIPSTICK_LINEUP[4],
          LIPSTICK_LINEUP[Math.floor(Math.random() * 5)],
          LIPSTICK_LINEUP[5]
        ];
      } else {
        pool = [...SNOW_CREAM_LINEUP, ...SNOW_CREAM_LINEUP];
      }
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      state.tray = pool.map((item, idx) => ({
        index: idx,
        item,
        opened: false,
        shaken: false,
        eliminated: []
      }));
      state.selectedBoxIdx = null;
      renderTray();
      renderBoxActionPanel();
    }

    function secretSilhouetteSVG(sizeClass = "w-14 h-24") {
      return `
        <svg viewBox="0 0 60 105" class="${sizeClass} mx-auto drop-shadow" aria-hidden="true">
          <rect x="13" y="56" width="34" height="44" rx="4" fill="#090D16" stroke="#FBBF24" stroke-width="2.5"/>
          <rect x="18" y="34" width="24" height="22" rx="2" fill="#090D16" stroke="#FBBF24" stroke-width="2.2"/>
          <path d="M20 34 L40 34 L39 14 Q36 4 28 6 Q20 9 20 20 Z" fill="#090D16" stroke="#FBBF24" stroke-width="2.2"/>
          <text x="30" y="83" text-anchor="middle" fill="#FBBF24" font-size="24" font-weight="900" font-family="Inter, sans-serif">?</text>
        </svg>
      `;
    }

    function goldenRevealedSVG(sizeClass = "w-16 h-28") {
      return `
        <svg viewBox="0 0 60 105" class="${sizeClass} mx-auto drop-shadow-lg" aria-hidden="true">
          <defs>
            <linearGradient id="goldTube" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#FEF08A"/>
              <stop offset="45%" stop-color="#F59E0B"/>
              <stop offset="100%" stop-color="#B45309"/>
            </linearGradient>
            <linearGradient id="goldBalm" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#FDE68A"/>
              <stop offset="100%" stop-color="#EA580C"/>
            </linearGradient>
          </defs>
          <rect x="13" y="56" width="34" height="44" rx="4" fill="url(#goldTube)" stroke="#FEF9C3" stroke-width="1.8"/>
          <rect x="18" y="34" width="24" height="22" rx="2" fill="#FCD34D" stroke="#FEF9C3" stroke-width="1.2"/>
          <path d="M20 34 L40 34 L39 14 Q36 4 28 6 Q20 9 20 20 Z" fill="url(#goldBalm)" stroke="#FEF08A" stroke-width="1.2"/>
          <text x="30" y="82" text-anchor="middle" fill="#78350F" font-size="11" font-weight="900">24K</text>
        </svg>
      `;
    }

    function renderTray() {
      const grid = document.getElementById("trayGrid");
      const remaining = state.tray.filter(b => !b.opened).length;
      document.getElementById("trayRemaining").textContent = `${remaining} / 12`;
      const seriesLabel = state.trayMode === "lip" ? "LIP BALM" : "SNOW CREAM";

      grid.innerHTML = state.tray.map(box => {
        const isSelected = state.selectedBoxIdx === box.index;
        if (box.opened) {
          return `
            <button type="button" data-box="${box.index}" class="tray-box rounded-xl p-2.5 border text-center transition-all ${box.item.secret ? 'bg-amber-400/20 border-amber-400' : 'bg-white/10 border-white/20'}">
              <div class="h-16 flex items-center justify-center mb-1">
                ${(box.item.secret && !box.item.img) ? goldenRevealedSVG("w-10 h-16") : `<img src="${box.item.img}" alt="${box.item.name}" class="max-h-16 object-contain rounded" />`}
              </div>
              <div class="text-[10px] font-bold truncate ${box.item.secret ? 'text-amber-300' : 'text-white'}">${box.item.code} ${box.item.name}</div>
            </button>
          `;
        }
        return `
          <button type="button" data-box="${box.index}" class="tray-box group relative rounded-xl p-2.5 border transition-all text-center ${isSelected ? 'bg-red-600/25 border-amber-300 ring-2 ring-amber-300 scale-[1.03]' : 'bg-[#19234a] border-indigo-400/30 hover:border-amber-300/80 hover:-translate-y-0.5'}">
            <span class="absolute top-1.5 left-2 text-[10px] font-black text-amber-300/90">#${box.index + 1}</span>
            ${box.shaken ? `<span class="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-400" title="已搖盒"></span>` : ''}
            <div class="h-16 flex flex-col items-center justify-center pt-2">
              <span class="bobo-red text-white text-[8px] font-black px-1.5 py-0.5 rounded-xs mb-1">BOBO MART</span>
              <span class="text-[9px] font-extrabold text-amber-200 tracking-tight leading-tight">${seriesLabel}</span>
            </div>
            <div class="text-[10px] text-indigo-200 font-semibold mt-1">${isSelected ? '已選中' : '點擊選盒'}</div>
          </button>
        `;
      }).join("");

      grid.querySelectorAll(".tray-box").forEach(btn => {
        btn.addEventListener("click", () => {
          state.selectedBoxIdx = Number(btn.dataset.box);
          renderTray();
          renderBoxActionPanel();
        });
      });
    }

    function renderBoxActionPanel() {
      const label = document.getElementById("selectedBoxLabel");
      const preview = document.getElementById("stagePreview");
      const hintBox = document.getElementById("hintBox");
      const hintText = document.getElementById("hintText");
      const shakeBtn = document.getElementById("shakeBoxBtn");
      const unboxBtn = document.getElementById("unboxBtn");
      const defaultImg = state.trayMode === "lip" ? ASSETS.posterLipsticks : ASSETS.snowcreamShowcase;

      if (state.selectedBoxIdx === null) {
        label.textContent = "請先在左側點選 1 個盲盒";
        preview.innerHTML = `<img src="${defaultImg}" alt="Sealed Blind Box" class="h-32 object-contain rounded shadow" /><p class="text-xs text-neutral-500 mt-2 font-medium">點擊左側編號 1–12 的盲盒開始搖盒或拆盒</p>`;
        hintBox.classList.add("hidden");
        shakeBtn.disabled = true;
        unboxBtn.disabled = true;
        return;
      }

      const box = state.tray[state.selectedBoxIdx];
      label.textContent = `已選擇：#${box.index + 1} 號${state.trayMode === 'lip' ? '潤唇膏' : '雪花膏'}盲盒`;

      if (box.opened) {
        shakeBtn.disabled = true;
        unboxBtn.disabled = true;
        hintBox.classList.add("hidden");
        preview.innerHTML = `
          <div class="animate-pop flex flex-col items-center">
            <span class="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full mb-1.5 ${box.item.secret ? 'bg-amber-400 text-neutral-950' : 'bg-neutral-900 text-white'}">${box.item.odds}</span>
            ${(box.item.secret && !box.item.img) ? goldenRevealedSVG("w-14 h-24") : `<img src="${box.item.img}" alt="${box.item.name}" class="h-24 object-contain rounded" />`}
            <div class="text-sm font-black text-neutral-950 mt-1">${box.item.code} ${box.item.name}</div>
            <div class="text-[11px] text-neutral-600">${box.item.finish} · ${box.item.scent}</div>
          </div>
        `;
      } else {
        shakeBtn.disabled = false;
        unboxBtn.disabled = false;
        preview.innerHTML = `
          <div id="sealedStageBox" class="flex flex-col items-center">
            <div class="w-24 h-28 bobo-navy rounded-xl border-2 border-amber-400 shadow-lg flex flex-col items-center justify-center p-2 text-center">
              <span class="bobo-red text-white text-[9px] font-black px-2 py-0.5 rounded-xs mb-1.5">BOBO MART</span>
              <span class="text-xs font-black text-amber-300 leading-tight">${state.trayMode === 'lip' ? 'LIP BALM' : 'SNOW<br/>CREAM'}</span>
              <span class="text-[10px] text-indigo-200 mt-1.5 font-bold">BOX #${box.index + 1}</span>
            </div>
            <p class="text-xs text-neutral-500 mt-2 font-medium">未拆封 · 可先搖盒排除 2 個款式</p>
          </div>
        `;
        if (box.shaken) {
          hintBox.classList.remove("hidden");
          hintText.innerHTML = `這盒<strong>不是</strong>「${box.eliminated.join("」、「")}」！<br/>線索：${box.item.clue}`;
        } else {
          hintBox.classList.add("hidden");
        }
      }
      refreshIcons();
    }

    function handleShakeBox() {
      if (state.selectedBoxIdx === null) return;
      const box = state.tray[state.selectedBoxIdx];
      if (box.opened) return;
      const shakeBtn = document.getElementById("shakeBoxBtn");
      if (shakeBtn && shakeBtn.disabled) return;

      if (!box.shaken) {
        const sourceList = state.trayMode === "lip" ? LIPSTICK_LINEUP : SNOW_CREAM_LINEUP;
        const others = sourceList.filter(x => x.id !== box.item.id);
        others.sort(() => Math.random() - 0.5);
        box.eliminated = [others[0].name, others[1].name];
        box.shaken = true;
      }

      const hintBox = document.getElementById("hintBox");
      if (hintBox) hintBox.classList.add("hidden");

      const origLabel = shakeBtn ? shakeBtn.textContent : "";
      if (shakeBtn) {
        shakeBtn.disabled = true;
        shakeBtn.textContent = "搖盒聽聲中...";
      }

      const stageEl = document.getElementById("sealedStageBox");
      if (stageEl) {
        stageEl.classList.remove("animate-shake");
        void stageEl.offsetWidth;
        stageEl.classList.add("animate-shake");
      }

      const trayEl = document.querySelector(`#trayGrid .tray-box[data-box="${box.index}"]`);
      if (trayEl) {
        trayEl.classList.remove("is-shaking");
        void trayEl.offsetWidth;
        trayEl.classList.add("is-shaking");
      }

      clearTimeout(handleShakeBox._timer);
      handleShakeBox._timer = setTimeout(() => {
        if (trayEl) trayEl.classList.remove("is-shaking");
        if (shakeBtn) {
          shakeBtn.disabled = false;
          shakeBtn.textContent = origLabel || "搖盒提示 (SHAKE)";
        }
        renderTray();
        renderBoxActionPanel();
        showToast(`#${box.index + 1} 號盲盒搖盒完成！已排除 2 款`);
      }, 720);
    }

    function handleUnbox() {
      if (state.selectedBoxIdx === null) return;
      const box = state.tray[state.selectedBoxIdx];
      if (box.opened) return;
      box.opened = true;
      state.unboxed.push(box.item);
      renderTray();
      renderBoxActionPanel();
      renderUnboxedShelf();

      if (window.confetti) {
        window.confetti({
          particleCount: box.item.secret ? 130 : 55,
          spread: box.item.secret ? 90 : 60,
          origin: { y: 0.6 },
          colors: box.item.secret ? ['#FBBF24', '#F59E0B', '#FEF08A', '#E60012'] : ['#E60012', '#FBBF24', '#FFFFFF']
        });
      }
      showToast(box.item.secret ? `恭喜抽中 1/12 純金隱藏款！` : `抽出「${box.item.code} ${box.item.name}」！`);
    }

    function renderUnboxedShelf() {
      document.getElementById("unboxedCount").textContent = state.unboxed.length;
      const shelf = document.getElementById("unboxedShelf");
      if (!state.unboxed.length) {
        shelf.innerHTML = `<span>尚未抽出任何款式，快選擇潤唇膏或雪花膏盲盒試試手氣！</span>`;
        return;
      }
      shelf.innerHTML = state.unboxed.map(item => `
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${item.secret ? 'bg-amber-400 text-neutral-950' : 'bg-white/15 text-white'}">
          ${item.secret ? '★ ' : ''}${item.series === 'cream' ? '[雪花膏] ' : (item.series === 'soap' ? '[皂中皂] ' : '[潤唇膏] ')}${item.name}
        </span>
      `).join("");
    }

    function renderProducts() {
      const grid = document.getElementById("productGrid");
      const list = state.activeCategory === "all"
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === state.activeCategory);

      grid.innerHTML = list.map(p => {
        const wished = state.wishlist.includes(p.id);
        return `
          <article class="group bg-white border border-neutral-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all flex flex-col">
            <div class="relative bg-neutral-100 aspect-[4/3] p-5 flex items-center justify-center overflow-hidden">
              <span class="promo-corner-ribbon">第二件五折</span>
              <span class="absolute bottom-3 left-3 z-10 bobo-red text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-xs">${p.badge}</span>
              <button type="button" data-wish="${p.id}" aria-label="Toggle wish list" class="wish-btn absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white shadow flex items-center justify-center ${wished ? 'text-bobo-red' : 'text-neutral-500'}">
                <i data-lucide="heart" class="w-4 h-4 ${wished ? 'fill-current' : ''}"></i>
              </button>
              <img src="${p.img}" alt="${p.name}" class="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300 cursor-pointer quick-view-trigger rounded-lg" data-pid="${p.id}" />
            </div>
            <div class="p-5 flex-1 flex flex-col">
              <div class="text-[11px] font-extrabold uppercase tracking-wider text-bobo-red mb-1">${p.sub}</div>
              <h3 class="text-base font-black text-neutral-950 leading-snug mb-2 cursor-pointer hover:text-red-600 quick-view-trigger" data-pid="${p.id}">${p.name}</h3>
              <p class="text-xs text-neutral-600 leading-relaxed mb-4">${p.specs}</p>
              <div class="mt-auto pt-3 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span class="text-xs text-neutral-400 block"><del class="price-orig">原價 MOP$${p.origPrice || 30}</del></span>
                  <span class="text-xl font-black text-bobo-red">現價優惠 MOP$${p.price.toFixed(2)} <span class="text-xs font-semibold text-neutral-400">/ ${p.trayMode ? '抽' : '個'}</span></span>
                </div>
                <div class="flex items-center gap-2">
                  ${p.trayMode
                    ? `<button type="button" data-draw="${p.trayMode}" class="draw-now-btn bobo-red hover:bg-red-700 text-white text-[11px] font-extrabold uppercase tracking-wider px-4 py-2 rounded-full transition-colors">線上搖盒</button>`
                    : `<button type="button" data-pid="${p.id}" class="quick-view-trigger bg-neutral-950 hover:bg-neutral-800 text-white text-[11px] font-extrabold uppercase tracking-wider px-4 py-2 rounded-full transition-colors">查看款式（單賣）</button>`}
                </div>
              </div>
            </div>
          </article>
        `;
      }).join("");

      grid.querySelectorAll(".add-cart-btn").forEach(b => b.addEventListener("click", () => addToCart(b.dataset.add)));
      grid.querySelectorAll(".draw-now-btn").forEach(b => b.addEventListener("click", () => switchTrayMode(b.dataset.draw, true)));
      grid.querySelectorAll(".wish-btn").forEach(b => b.addEventListener("click", () => toggleWishlist(b.dataset.wish)));
      grid.querySelectorAll(".quick-view-trigger").forEach(el => el.addEventListener("click", () => openProductDetail(el.dataset.pid)));
      refreshIcons();
    }

    function renderLineup() {
      const grid = document.getElementById("lineupGrid");
      grid.innerHTML = LIPSTICK_LINEUP.map(item => `
        <div class="rounded-2xl p-4 border text-center flex flex-col items-center transition-transform hover:-translate-y-1 ${item.secret ? 'bobo-navy border-amber-400 text-white shadow-md' : 'bg-white border-neutral-200 text-neutral-900'}">
          <span class="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full mb-3 ${item.secret ? 'bg-amber-400 text-neutral-950' : 'bg-neutral-100 text-neutral-600'}">${item.odds}</span>
          <div class="h-32 flex items-center justify-center mb-3">
            ${item.secret ? secretSilhouetteSVG("w-16 h-28") : `<img src="${item.img}" alt="${item.name}" class="max-h-32 object-contain drop-shadow" />`}
          </div>
          <div class="text-xs font-black ${item.secret ? 'text-amber-300' : 'text-neutral-950'}">${item.code} ${item.name}</div>
          <div class="text-[11px] mt-1 ${item.secret ? 'text-indigo-200' : 'text-neutral-500'}">${item.finish}</div>
          <div class="text-[10px] mt-0.5 ${item.secret ? 'text-amber-200/80' : 'text-neutral-400'}">香調：${item.scent}</div>
        </div>
      `).join("");
    }

    function renderSnowCream() {
      const grid = document.getElementById("snowCreamGrid");
      grid.innerHTML = SNOW_CREAM_LINEUP.map(item => `
        <div class="bg-neutral-50 border border-neutral-200 rounded-2xl p-3.5 text-center flex flex-col items-center hover:shadow-md transition-all">
          <span class="text-[10px] font-extrabold uppercase tracking-wider bg-neutral-900 text-white px-2 py-0.5 rounded-full mb-2.5">${item.odds}</span>
          <div class="w-full aspect-square bg-white rounded-xl p-2 flex items-center justify-center mb-2.5 border border-neutral-100">
            <img src="${item.img}" alt="${item.name}" class="max-h-full max-w-full object-contain rounded-lg" />
          </div>
          <div class="text-xs font-black text-neutral-950">${item.name}</div>
          <div class="text-[10px] font-bold text-bobo-red mt-0.5 truncate w-full">${item.tag}</div>
          <div class="text-[10px] text-neutral-500 mt-0.5">${item.finish}</div>
        </div>
      `).join("");
    }


    function renderFrozenSoap() {
      const grid = document.getElementById("frozenSoapGrid");
      if (!grid) return;
      grid.innerHTML = SOAP_LINEUP.map(item => `
        <div class="rounded-2xl border border-neutral-200 bg-white overflow-hidden flex flex-col hover:shadow-md transition-shadow">
          <div class="aspect-square bg-neutral-100 overflow-hidden relative">
            <img src="${item.img}" alt="${item.name}" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
            <span class="absolute top-2 left-2 z-10 bg-neutral-950/80 text-white text-[10px] font-black px-2 py-0.5 rounded">${item.code}</span>
          </div>
          <div class="p-3 flex flex-col flex-1">
            <div class="text-[10px] font-extrabold uppercase tracking-wider text-sky-700 truncate">${item.tag}</div>
            <div class="text-xs font-black text-neutral-950 mt-0.5">${item.name}</div>
            <div class="text-[11px] text-neutral-500 mt-0.5 flex-1">${item.scent} · ${item.odds}</div>
            <span class="mt-2 inline-block text-center text-[10px] font-bold bg-sky-100 text-sky-900 py-1.5 rounded-full">現場單賣 · 可挑款</span>
          </div>
        </div>
      `).join("");
    }

    function renderIPSection() {
      const tabs = document.getElementById("ipTabs");
      tabs.innerHTML = MASCOTS.map(m => `
        <button type="button" data-mid="${m.id}" class="ip-tab shrink-0 px-4 py-2 rounded-full text-xs font-extrabold tracking-wide transition-colors ${m.id === state.activeMascotId ? 'bobo-red text-white' : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'}">
          ${m.name}
        </button>
      `).join("");

      tabs.querySelectorAll(".ip-tab").forEach(btn => {
        btn.addEventListener("click", () => {
          state.activeMascotId = btn.dataset.mid;
          renderIPSection();
        });
      });

      const active = MASCOTS.find(m => m.id === state.activeMascotId) || MASCOTS[0];
      const prod = PRODUCTS.find(p => p.id === active.productId) || PRODUCTS[0];
      const panel = document.getElementById("ipPanel");
      panel.innerHTML = `
        <div class="md:col-span-5 bg-white rounded-2xl p-6 flex items-center justify-center border border-neutral-200">
          <img src="${active.img}" alt="${active.name}" class="w-56 h-56 object-contain" />
        </div>
        <div class="md:col-span-7 space-y-4">
          <div>
            <span class="text-xs font-extrabold uppercase tracking-widest text-bobo-red">${active.role}</span>
            <h3 class="text-2xl sm:text-3xl font-black text-neutral-950 mt-1">${active.name}</h3>
          </div>
          <blockquote class="text-sm sm:text-base font-bold text-neutral-800 border-l-4 border-bobo-red pl-4 py-1 bg-white rounded-r-lg">${active.quote}</blockquote>
          <p class="text-sm text-neutral-600 leading-relaxed">${active.bio}</p>
          <div class="pt-2 flex flex-wrap items-center gap-3">
            <span class="text-xs font-bold bg-neutral-200/80 text-neutral-800 px-3 py-1.5 rounded-full">盲盒可能抽中：${active.pairedStyle}</span>
            <button type="button" id="ipAddCartBtn" class="bobo-red hover:bg-red-700 text-white text-xs font-extrabold uppercase tracking-wider px-5 py-2.5 rounded-full transition-colors">
              ${prod.trayMode ? '前往 BOBO NOW 抽盲盒' : '查看商品詳情'}
            </button>
          </div>
        </div>
      `;
      document.getElementById("ipAddCartBtn").addEventListener("click", () => {
        if (prod.trayMode) switchTrayMode(prod.trayMode, true);
        else openProductDetail(prod.id);
      });
    }

    function addToCart(productId, qty = 1) {
      const existing = state.cart.find(c => c.id === productId);
      if (existing) {
        existing.qty += qty;
      } else {
        const prod = PRODUCTS.find(p => p.id === productId);
        if (!prod) return;
        state.cart.push({ ...prod, qty });
      }
      renderCart();
      showToast("已將隨機盲盒加入購物袋！");
    }

    function updateCartQty(productId, delta) {
      const idx = state.cart.findIndex(c => c.id === productId);
      if (idx === -1) return;
      state.cart[idx].qty += delta;
      if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
      renderCart();
    }

    function renderCart() {
      const badge = document.getElementById("cartBadge");
      const drawerCount = document.getElementById("cartDrawerCount");
      const subEl = document.getElementById("cartSubtotal");
      const list = document.getElementById("cartItems");
      if (!badge && !drawerCount && !list) return;
      const totalQty = state.cart.reduce((s, c) => s + c.qty, 0);
      const subtotal = state.cart.reduce((s, c) => s + c.price * c.qty, 0);
      if (badge) badge.textContent = totalQty;
      if (drawerCount) drawerCount.textContent = totalQty;
      if (subEl) subEl.textContent = `MOP$${subtotal.toFixed(2)}`;
      if (!list) return;
      if (!state.cart.length) {
        list.innerHTML = `<div class="text-center py-12 text-neutral-400 text-sm">購物袋目前是空的，去 BOBO NOW 抽一盒盲盒吧！</div>`;
        return;
      }
      list.innerHTML = state.cart.map(c => `
        <div class="flex gap-3.5 items-center border-b border-neutral-100 pb-4">
          <img src="${c.img}" alt="${c.name}" class="w-16 h-16 object-contain bg-neutral-100 rounded-lg p-1.5 shrink-0" />
          <div class="flex-1 min-w-0">
            <div class="text-xs font-bold text-neutral-950 truncate">${c.name}</div>
            <div class="text-[10px] text-neutral-500">隨機密封出貨 · 不可指定款式</div>
            <div class="text-xs font-black text-bobo-red mt-0.5">MOP$${c.price.toFixed(2)}</div>
            <div class="flex items-center gap-2 mt-2">
              <button type="button" data-dec="${c.id}" class="cart-dec w-6 h-6 rounded-full border border-neutral-300 text-xs font-bold hover:bg-neutral-100">−</button>
              <span class="text-xs font-bold w-5 text-center">${c.qty}</span>
              <button type="button" data-inc="${c.id}" class="cart-inc w-6 h-6 rounded-full border border-neutral-300 text-xs font-bold hover:bg-neutral-100">+</button>
            </div>
          </div>
        </div>
      `).join("");

      list.querySelectorAll(".cart-dec").forEach(b => b.addEventListener("click", () => updateCartQty(b.dataset.dec, -1)));
      list.querySelectorAll(".cart-inc").forEach(b => b.addEventListener("click", () => updateCartQty(b.dataset.inc, 1)));
    }

    function toggleWishlist(productId) {
      const idx = state.wishlist.indexOf(productId);
      if (idx === -1) {
        state.wishlist.push(productId);
        showToast("已加入心願清單");
      } else {
        state.wishlist.splice(idx, 1);
        showToast("已從心願清單移除");
      }
      renderWishlist();
      renderProducts();
    }

    function renderWishlist() {
      const count = state.wishlist.length;
      const badge = document.getElementById("wishlistBadge");
      badge.textContent = count;
      badge.classList.toggle("hidden", count === 0);
      document.getElementById("wishlistDrawerCount").textContent = count;

      const list = document.getElementById("wishlistItems");
      if (!count) {
        list.innerHTML = `<div class="text-center py-12 text-neutral-400 text-sm">尚未收藏任何盲盒</div>`;
        return;
      }
      list.innerHTML = state.wishlist.map(id => {
        const p = PRODUCTS.find(x => x.id === id);
        if (!p) return "";
        return `
          <div class="flex gap-3.5 items-center border-b border-neutral-100 pb-4">
            <img src="${p.img}" alt="${p.name}" class="w-16 h-16 object-contain bg-neutral-100 rounded-lg p-1.5 shrink-0" />
            <div class="flex-1 min-w-0">
              <div class="text-xs font-bold text-neutral-950 truncate">${p.name}</div>
              <div class="text-xs font-black text-neutral-900 mt-0.5"><del class="price-orig text-neutral-400">MOP$${p.origPrice || 30}</del> <span class="text-bobo-red">現價優惠 MOP$${p.price.toFixed(2)}</span></div>
              <div class="flex gap-2 mt-2">
                ${p.trayMode
                  ? `<button type="button" data-draw="${p.trayMode}" class="wish-move bg-neutral-950 text-white text-[10px] font-bold uppercase px-3 py-1 rounded-full">線上搖盒</button>`
                  : `<button type="button" data-pid="${p.id}" class="wish-detail bg-neutral-950 text-white text-[10px] font-bold uppercase px-3 py-1 rounded-full">查看商品</button>`}
                <button type="button" data-rm="${p.id}" class="wish-rm text-[10px] font-bold text-neutral-500 hover:text-red-600">移除</button>
              </div>
            </div>
          </div>
        `;
      }).join("");

      list.querySelectorAll(".wish-move").forEach(b => b.addEventListener("click", () => {
        const wDrawer = document.getElementById("wishlistDrawer");
        if (wDrawer) wDrawer.classList.add("hidden");
        switchTrayMode(b.dataset.draw, true);
      }));
      list.querySelectorAll(".wish-detail").forEach(b => b.addEventListener("click", () => {
        const wDrawer = document.getElementById("wishlistDrawer");
        if (wDrawer) wDrawer.classList.add("hidden");
        openProductDetail(b.dataset.pid);
      }));
      list.querySelectorAll(".wish-rm").forEach(b => b.addEventListener("click", () => toggleWishlist(b.dataset.rm)));
    }

    function openProductDetail(pid) {
      const p = PRODUCTS.find(x => x.id === pid);
      if (!p) return;
      const modal = document.getElementById("detailModal");
      const content = document.getElementById("detailContent");
      content.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-2">
          <div class="relative overflow-hidden bg-neutral-100 p-6 flex items-center justify-center">
            <span class="promo-corner-ribbon">第二件五折</span>
            <img src="${p.img}" alt="${p.name}" class="max-h-72 object-contain rounded-lg" />
          </div>
          <div class="p-6 flex flex-col">
            <div class="flex items-start justify-between gap-2 mb-2">
              <span class="bobo-red text-white text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-xs">${p.badge}</span>
              <button type="button" id="closeDetailInnerBtn" class="text-neutral-400 hover:text-neutral-900 font-bold">✕</button>
            </div>
            <h3 class="text-lg font-black text-neutral-950 leading-snug">${p.name}</h3>
            <div class="text-xs text-neutral-500 mt-1">${p.sub}</div>
            <div class="my-3 flex flex-wrap items-baseline gap-2">
              <del class="price-orig text-sm text-neutral-400">原價 MOP$${p.origPrice || 30}</del>
              <span class="text-2xl font-black text-bobo-red">現價優惠 MOP$${p.price.toFixed(2)}</span>
            </div>
            <p class="text-xs text-neutral-600 leading-relaxed mb-4">${p.specs}</p>
            <div class="bg-amber-50 border border-amber-200 rounded-lg p-3 text-[11px] text-amber-900 mb-5">
              全系列無添加防腐劑／抗菌劑，僅供外用請勿吞食；潤唇膏／雪花膏建議 3 個月內用完（盲盒隨機出貨）、皂中皂密封保存建議 6 個月內用完（無盲盒包裝，四樓走廊現場單賣可挑款）。<br/>
              <strong>退換說明：</strong>所有商品一經發貨不經退換，小作坊誠實小本營利，若商品有任意問題或不滿意，敬請原諒。
            </div>
            <div class="mt-auto">
              <button type="button" id="detailDrawBtn" class="w-full bobo-red hover:bg-red-700 text-white text-xs font-extrabold uppercase tracking-wider py-3 rounded-full transition-colors">
                ${p.trayMode ? '前往線上搖盒' : '前往皂中皂圖鑑（現場單賣）'}
              </button>
            </div>
          </div>
        </div>
      `;
      modal.classList.remove("hidden");
      document.getElementById("closeDetailInnerBtn").addEventListener("click", () => modal.classList.add("hidden"));
      document.getElementById("detailDrawBtn").addEventListener("click", () => {
        modal.classList.add("hidden");
        if (p.trayMode) {
          switchTrayMode(p.trayMode, true);
        } else {
          const soapSec = document.getElementById("frozen-soap-series");
          if (soapSec) soapSec.scrollIntoView({ behavior: "smooth" });
        }
      });
    }

    function openCheckoutModal() {
      if (!state.cart.length) {
        showToast("購物袋是空的，請先抽取盲盒");
        return;
      }
      const subtotal = state.cart.reduce((s, c) => s + c.price * c.qty, 0);
      const orderNo = "BM2026-" + Math.floor(100000 + Math.random() * 900000);
      const bonusResult = grantPurchaseBonusAfterCheckout();
      document.getElementById("cartDrawer").classList.add("hidden");
      const modal = document.getElementById("detailModal");
      const content = document.getElementById("detailContent");
      content.innerHTML = `
        <div class="p-8 text-center">
          <div class="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <i data-lucide="check" class="w-7 h-7"></i>
          </div>
          <span class="bobo-red text-white text-[10px] font-black uppercase px-2.5 py-0.5 rounded-xs">DEMO ORDER CONFIRMED</span>
          <h3 class="text-xl font-black text-neutral-950 mt-3">盲盒預約成功！北極加班部已接單</h3>
          <p class="text-xs text-neutral-500 mt-1">預約單號：<strong>${orderNo}</strong> · 總計：<strong>MOP$${subtotal.toFixed(2)}</strong></p>
          <p class="text-xs text-neutral-600 mt-4 bg-neutral-50 border border-neutral-200 rounded-xl p-3.5">
            此為 BOBO MART 澳門高中化學專題模擬官網，正式販售日請憑截圖至校園化學攤位現場付款抽取實體盲盒！
          </p>
          <div class="mt-3 bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 text-xs text-emerald-900">${bonusResult}</div>
          <button type="button" id="finishOrderBtn" class="mt-6 bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-extrabold uppercase tracking-wider px-8 py-3 rounded-full">
            返回官網繼續抽
          </button>
        </div>
      `;
      modal.classList.remove("hidden");
      refreshIcons();
      state.cart = [];
      renderCart();
      document.getElementById("finishOrderBtn").addEventListener("click", () => modal.classList.add("hidden"));
    }

    function renderSearch(query = "") {
      const q = query.trim().toLowerCase();
      const box = document.getElementById("searchResults");
      const matches = PRODUCTS.filter(p => !q || p.name.toLowerCase().includes(q) || p.specs.toLowerCase().includes(q) || p.sub.toLowerCase().includes(q));
      if (!matches.length) {
        box.innerHTML = `<div class="py-8 text-center text-xs text-neutral-400">找不到與「${escapeHtml(query)}」相符的盲盒</div>`;
        return;
      }
      box.innerHTML = matches.map(p => `
        <button type="button" data-spid="${p.id}" class="search-item w-full flex items-center gap-3 py-3 text-left hover:bg-neutral-50 px-2 rounded-lg">
          <img src="${p.img}" alt="${p.name}" class="w-12 h-12 object-contain bg-neutral-100 rounded p-1 shrink-0" />
          <div class="flex-1 min-w-0">
            <div class="text-xs font-bold text-neutral-950 truncate">${p.name}</div>
            <div class="text-[11px] text-neutral-500 truncate">${p.sub}</div>
          </div>
          <span class="text-xs font-black text-bobo-red shrink-0"><del class="price-orig text-neutral-400">MOP$${p.origPrice || 30}</del> 現價優惠 MOP$${p.price.toFixed(2)}</span>
        </button>
      `).join("");
      box.querySelectorAll(".search-item").forEach(btn => {
        btn.addEventListener("click", () => {
          document.getElementById("searchModal").classList.add("hidden");
          openProductDetail(btn.dataset.spid);
        });
      });
    }


    // =========================================================================
    // FREE LIMITED XMAS EGG EVENT (1-100 LUCKY DRAW + BUYER BONUS + FRIDAY DRAW)
    // =========================================================================
    const EVENT_STORAGE_KEY = "bobo_mart_xmas_event_v1";
    const DEFAULT_EVENT_STATE = {
      currentUser: null, // accountId string
      users: {}, // { [accountId]: { name, numbers: [], bonusUnlocked: false } }
      claimed: {}, // { [num]: accountId }
      validCodes: [],
      usedCodes: [],
      fridayWinners: null // { lip, cream, soap }
    };

    let eventState = JSON.parse(JSON.stringify(DEFAULT_EVENT_STATE));
    let eventRollingTimer = null;
    let isEventSpinning = false;
    let verifiedGasCode = null;

    function loadEventState() {
      try {
        const raw = localStorage.getItem(EVENT_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          eventState = Object.assign(JSON.parse(JSON.stringify(DEFAULT_EVENT_STATE)), parsed);
          const testCodes = new Set(["BOBO2026", "WORKMAS", "DUDUDEER"]);
          eventState.validCodes = Array.isArray(eventState.validCodes)
            ? eventState.validCodes.filter((c) => !testCodes.has(c))
            : [];
          if (!Array.isArray(eventState.usedCodes)) eventState.usedCodes = [];
          if (window.BoboGasAPI && window.BoboGasAPI.isConfigured()) {
            eventState.fridayWinners = null;
          }
        }
      } catch (e) {}
    }

    function saveEventState() {
      try {
        localStorage.setItem(EVENT_STORAGE_KEY, JSON.stringify(eventState));
      } catch (e) {}
    }

    function getCurrentEventUser() {
      if (!eventState.currentUser) return null;
      return eventState.users[eventState.currentUser] || null;
    }

    function getUserMaxDraws(user) {
      if (!user) return 0;
      return (user.bonusUnlocked ? 2 : 1) + (user.extraGasDraws || 0);
    }

    function getRemainingEventNumbers() {
      const avail = [];
      for (let i = 1; i <= 100; i++) {
        if (!eventState.claimed[String(i)]) avail.push(i);
      }
      return avail;
    }

    function generateOneTimeBoothCode() {
      const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      let code = "BM";
      for (let i = 0; i < 6; i++) {
        code += chars[Math.floor(Math.random() * chars.length)];
      }
      if (!eventState.validCodes.includes(code)) {
        eventState.validCodes.push(code);
        saveEventState();
      }
      return code;
    }

    function grantPurchaseBonusAfterCheckout() {
      const user = getCurrentEventUser();
      if (user) {
        if (!user.bonusUnlocked) {
          user.bonusUnlocked = true;
          saveEventState();
          renderFreeEvent();
          return `<strong>限時聖蛋活動已自動加碼！</strong> 帳號 <strong>${escapeHtml(eventState.currentUser)}</strong> 已解鎖 <strong>+1 次</strong>免費抽號資格，快去「免費聖蛋活動」再抽一次！`;
        }
        return `帳號 <strong>${escapeHtml(eventState.currentUser)}</strong> 已擁有已購加碼抽號資格（每帳號限加碼 1 次）。`;
      }
      const code = generateOneTimeBoothCode();
      return `<strong>已購加碼專屬核銷碼：</strong><span class="font-black tracking-widest text-emerald-700">${code}</span><br/>登入「免費獲取・限時聖蛋活動」後輸入此碼，即可多抽 1 次 1–100 幸運號！`;
    }

    function renderFreeEvent() {
      const claimedCount = Object.keys(eventState.claimed).length;
      document.getElementById("eventClaimedCount").textContent = claimedCount;
      document.getElementById("eventProgressBar").style.width = `${Math.min(100, claimedCount)}%`;

      const user = getCurrentEventUser();
      const loginForm = document.getElementById("eventLoginForm");
      const userStatus = document.getElementById("eventUserStatus");
      const logoutBtn = document.getElementById("eventLogoutBtn");
      const drawBtn = document.getElementById("eventDrawBtn");
      const drawHint = document.getElementById("eventDrawHint");
      const bonusBadge = document.getElementById("eventBonusBadge");

      if (!user) {
        loginForm.classList.remove("hidden");
        userStatus.classList.add("hidden");
        logoutBtn.classList.add("hidden");
        drawBtn.disabled = claimedCount >= 100;
        drawBtn.textContent = claimedCount >= 100 ? "前 100 名額已滿" : "請先登入以抽取 1–100 號碼";
        drawHint.textContent = "請先在上方選擇身分並輸入班級／姓名登入，即可免費抽 1 個 1–100 幸運數字！";
        bonusBadge.textContent = "登入後可解鎖";
        bonusBadge.className = "text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-white/10 text-indigo-200";
      } else {
        loginForm.classList.add("hidden");
        userStatus.classList.remove("hidden");
        logoutBtn.classList.remove("hidden");
        document.getElementById("eventUserNameDisplay").textContent = user.name || eventState.currentUser;
        document.getElementById("eventUserIdDisplay").textContent = eventState.currentUser;

        const maxDraws = getUserMaxDraws(user);
        const left = Math.max(0, maxDraws - user.numbers.length);
        document.getElementById("eventDrawsLeft").textContent = left;
        document.getElementById("eventUserNumbers").textContent = user.numbers.length
          ? user.numbers.map(n => `#${String(n).padStart(2, "0")}`).join("、")
          : "尚未抽取";

        if (user.bonusUnlocked) {
          bonusBadge.textContent = "已解鎖已購加碼 (+1)";
          bonusBadge.className = "text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-emerald-400 text-neutral-950";
        } else {
          bonusBadge.textContent = "買過可加碼 +1 次";
          bonusBadge.className = "text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-amber-400/20 text-amber-300";
        }

        if (claimedCount >= 100) {
          drawBtn.disabled = true;
          drawBtn.textContent = "前 100 名額已全數抽完";
          drawHint.textContent = "本次聖蛋活動 1–100 號已全數領畢，敬請期待星期五下午開獎！";
        } else if (left <= 0) {
          drawBtn.disabled = true;
          drawBtn.textContent = user.bonusUnlocked ? "本帳號抽號次數已用完" : "免費次數已用完（購買可再抽 1 次）";
          drawHint.textContent = user.bonusUnlocked
            ? `你已抽出 ${user.numbers.length} 個幸運號碼，請鎖定星期五下午現場開獎！`
            : "你已完成免費抽號！只要購買盲盒或輸入現場消費核銷碼，即可再解鎖 1 次抽號機會。";
        } else {
          drawBtn.disabled = false;
          drawBtn.textContent = user.numbers.length === 0 ? "立即抽取 1–100 幸運數字" : "使用已購加碼 · 再抽 1 個幸運數字";
          drawHint.textContent = `目前尚有 ${100 - claimedCount} 個號碼未抽出，點擊按鈕立即抽取專屬幸運號！`;
        }
      }

      // Render Friday winners if drawn
      const w = eventState.fridayWinners;
      document.getElementById("winNumLip").textContent = w ? String(w.lip).padStart(2, "0") : "?";
      document.getElementById("winNumCream").textContent = w ? String(w.cream).padStart(2, "0") : "?";
      document.getElementById("winNumSoap").textContent = w ? String(w.soap).padStart(2, "0") : "?";

      const banner = document.getElementById("eventWinCheckBanner");
      if (w && user && user.numbers.length) {
        const hits = [];
        if (user.numbers.includes(w.lip)) hits.push(`潤唇膏盲盒 (#${w.lip})`);
        if (user.numbers.includes(w.cream)) hits.push(`雪花膏盲盒 (#${w.cream})`);
        if (user.numbers.includes(w.soap)) hits.push(`凍結的嘟嘟鹿皂中皂 (#${w.soap})`);
        banner.classList.remove("hidden");
        if (hits.length) {
          banner.className = "rounded-xl p-3 mb-4 text-xs font-black text-center bg-emerald-100 text-emerald-900 border border-emerald-300";
          banner.textContent = `恭喜中獎！你的帳號抽中：${hits.join("、")}，請於 2026 年 12 月 18 日（星期五）下課後 30 分鐘內，前往四樓走廊攤位找工作人員兌換！`;
        } else {
          banner.className = "rounded-xl p-3 mb-4 text-xs font-bold text-center bg-neutral-100 text-neutral-600";
          banner.textContent = `本次開獎結果尚未對中你的號碼（${user.numbers.join("、")}），感謝支持校園義賣！`;
        }
      } else {
        banner.classList.add("hidden");
      }

      // Sync rolling display box with user's latest drawn number when not spinning
      const rollingEl = document.getElementById("eventRollingNum");
      if (rollingEl && !isEventSpinning) {
        if (user && Array.isArray(user.numbers) && user.numbers.length) {
          const latestNum = user.numbers[user.numbers.length - 1];
          rollingEl.textContent = String(latestNum).padStart(2, "0");
        } else {
          rollingEl.textContent = "--";
        }
      }

      // Render 1-100 Number Wall
      const wall = document.getElementById("eventNumberWallGrid");
      if (wall) {
        let cells = "";
        for (let i = 1; i <= 100; i++) {
          const owner = eventState.claimed[String(i)];
          const isMine = (owner && owner === eventState.currentUser) || (user && Array.isArray(user.numbers) && user.numbers.includes(i));
          const isWinner = w && (w.lip === i || w.cream === i || w.soap === i);
          let cls = "bg-white/10 text-indigo-100";
          if (isWinner) cls = "bobo-red text-white ring-2 ring-amber-300";
          else if (isMine) cls = "bg-amber-400 text-neutral-950";
          else if (owner) cls = "bg-neutral-800/80 text-neutral-500 line-through";
          cells += `<div title="${isMine ? '我的號碼' : (owner ? '已被 ' + escapeHtml(owner) + ' 抽走' : '尚未抽出')}" class="py-1.5 rounded text-center tabular-nums ${cls}">${i}</div>`;
        }
        wall.innerHTML = cells;
      }
    }

    function handleEventDraw() {
      const user = getCurrentEventUser();
      if (!user) {
        showToast("請先登入帳號再抽號！");
        document.getElementById("eventAccountInput").focus();
        return;
      }
      const maxDraws = getUserMaxDraws(user);
      if (user.numbers.length >= maxDraws) {
        showToast(user.bonusUnlocked ? "本帳號抽號次數已達上限！" : "免費次數已用完，買過商品可輸入核銷碼再抽一次！");
        return;
      }
      const avail = getRemainingEventNumbers();
      if (!avail.length) {
        showToast("前 100 名額已全部抽完！");
        renderFreeEvent();
        return;
      }

      const drawBtn = document.getElementById("eventDrawBtn");
      const numEl = document.getElementById("eventRollingNum");
      const displayBox = document.getElementById("eventNumberDisplay");
      drawBtn.disabled = true;
      isEventSpinning = true;
      clearTimeout(eventRollingTimer);
      if (displayBox) displayBox.classList.remove("is-landed");

      const useGasDraw = Boolean(window.BoboGasAPI && window.BoboGasAPI.isConfigured());
      const usedCode = verifiedGasCode;
      const fallbackFinalNum = avail[Math.floor(Math.random() * avail.length)];

      let gasResult = null;
      let gasError = null;
      if (useGasDraw) {
        drawBtn.textContent = "同步試算表抽號中...";
        window.BoboGasAPI.drawNumber({
          accountId: eventState.currentUser,
          nickname: user.name || eventState.currentUser,
          code: usedCode || ""
        })
          .then((res) => { gasResult = res; })
          .catch((err) => { gasError = err || new Error("Network error"); });
      } else {
        drawBtn.textContent = "幸運號碼減速中...";
        gasResult = {
          ok: true,
          number: fallbackFinalNum,
          message: `恭喜抽中幸運號碼 #${fallbackFinalNum}！請截圖留念並留意星期五下午開獎`
        };
      }

      const finishLocalDraw = (chosenNum, toastMsg) => {
        numEl.textContent = String(chosenNum).padStart(2, "0");
        eventRollingTimer = setTimeout(() => {
          if (displayBox) {
            displayBox.classList.remove("is-landed");
            void displayBox.offsetWidth;
            displayBox.classList.add("is-landed");
          }
          if (!user.numbers.includes(chosenNum)) {
            user.numbers.push(chosenNum);
          }
          eventState.claimed[String(chosenNum)] = eventState.currentUser;
          isEventSpinning = false;
          saveEventState();
          renderFreeEvent();
          if (window.confetti) {
            window.confetti({ particleCount: 90, spread: 75, origin: { y: 0.65 } });
          }
          showToast(toastMsg);
        }, 500);
      };

      let lastShown = -1;
      const pickDisplayNum = (excludeNum) => {
        let candidate;
        let guard = 0;
        do {
          candidate = Math.floor(1 + Math.random() * 100);
          guard++;
        } while ((candidate === lastShown || candidate === excludeNum) && guard < 12);
        lastShown = candidate;
        return candidate;
      };

      const renderTick = (n, withTickAnim) => {
        numEl.textContent = String(n).padStart(2, "0");
        if (withTickAnim) {
          numEl.classList.remove("is-ticking");
          void numEl.offsetWidth;
          numEl.classList.add("is-ticking");
        }
      };

      const decelDelays = [55, 65, 80, 95, 115, 140, 175, 215, 265, 330, 410, 500];
      const startTime = Date.now();
      const MIN_SPIN_MS = 550;

      const runDeceleration = (res) => {
        const targetNum = Number(res.number);
        let step = 0;
        const nextDecel = () => {
          if (step < decelDelays.length - 1) {
            const n = pickDisplayNum(step === decelDelays.length - 2 ? targetNum : -1);
            renderTick(n, step >= 4);
            const delay = decelDelays[step];
            step++;
            eventRollingTimer = setTimeout(nextDecel, delay);
          } else {
            if (useGasDraw) {
              if (usedCode && !eventState.usedCodes.includes(usedCode)) {
                eventState.usedCodes.push(usedCode);
              }
              if (usedCode) verifiedGasCode = null;
            }
            finishLocalDraw(
              targetNum,
              res.message || `恭喜抽中幸運號碼 #${targetNum}！已同步寫入 Google 試算表`
            );
          }
        };
        eventRollingTimer = setTimeout(nextDecel, decelDelays[0]);
      };

      const spinPhase = () => {
        if (gasError) {
          isEventSpinning = false;
          numEl.textContent = "--";
          renderFreeEvent();
          showToast("連線 Google 試算表失敗，請檢查網路後重試");
          return;
        }
        if (gasResult && (Date.now() - startTime >= MIN_SPIN_MS)) {
          if (!gasResult.ok || !gasResult.number) {
            if (gasResult.reason === "ALREADY_USED" || gasResult.reason === "NOT_FOUND") {
              verifiedGasCode = null;
            }
            isEventSpinning = false;
            numEl.textContent = "--";
            renderFreeEvent();
            showToast(gasResult.message || "抽獎同步失敗，請稍後重試");
            return;
          }
          runDeceleration(gasResult);
          return;
        }
        renderTick(pickDisplayNum(-1), false);
        eventRollingTimer = setTimeout(spinPhase, 48);
      };

      spinPhase();
    }

    async function handleFridayDraw(authCreds) {
      if (window.BoboGasAPI && window.BoboGasAPI.isConfigured()) {
        if (!authCreds || typeof window.BoboGasAPI.adminFridayDraw !== "function") {
          showToast("僅限管理員於後台執行開獎！");
          return false;
        }
        try {
          const res = await window.BoboGasAPI.adminFridayDraw(authCreds.user, authCreds.pass);
          if (!res || !res.ok || !res.fridayWinners) {
            const hint = res && res.reason === "UNKNOWN_ACTION"
              ? "GAS 尚未更新版本，請於 Apps Script 建立新版本部署！"
              : ((res && res.message) || "開獎寫入試算表失敗，請稍後重試");
            showToast(hint);
            return false;
          }
          eventState.fridayWinners = res.fridayWinners;
          saveEventState();
          renderFreeEvent();
          if (window.confetti) {
            window.confetti({ particleCount: 120, spread: 90, origin: { y: 0.6 } });
          }
          const w = res.fridayWinners;
          showToast(`星期五開獎公佈！潤唇膏 #${w.lip} · 雪花膏 #${w.cream} · 皂中皂 #${w.soap}`);
          return true;
        } catch (err) {
          showToast("連線 GAS 開獎失敗，請稍後重試");
          return false;
        }
      }
      const pool = [];
      for (let i = 1; i <= 100; i++) pool.push(i);
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      eventState.fridayWinners = { lip: pool[0], cream: pool[1], soap: pool[2] };
      saveEventState();
      renderFreeEvent();
      if (window.confetti) {
        window.confetti({ particleCount: 120, spread: 90, origin: { y: 0.6 } });
      }
      showToast(`星期五開獎公佈！潤唇膏 #${pool[0]} · 雪花膏 #${pool[1]} · 皂中皂 #${pool[2]}`);
      return true;
    }

    document.addEventListener("DOMContentLoaded", () => {
      const PRICES_STORAGE_KEY = "bobo_mart_prices_v1";
      const DESCS_STORAGE_KEY = "bobo_mart_descs_v1";

      function updateTrayPriceLabels() {
        const pid = state.trayMode === "cream" ? "p-cream-single" : "p-single";
        const prod = PRODUCTS.find(p => p.id === pid);
        if (!prod) return;
        const hEl = document.getElementById("trayHeaderPrice");
        const sEl = document.getElementById("stagePriceLabel");
        const origP = prod.origPrice || 30;
        if (hEl) hEl.innerHTML = `<del class="price-orig">MOP$${origP}</del> 現價優惠 MOP$${prod.price.toFixed(2)} / PICK`;
        if (sEl) sEl.innerHTML = `<del class="price-orig">MOP$${origP}</del> <span class="text-bobo-red font-black">現價優惠 MOP$${prod.price.toFixed(2)}</span>`;
      }

      function syncAdminPriceInputs() {
        const lipInput = document.getElementById("adminPriceLip");
        const creamInput = document.getElementById("adminPriceCream");
        const soapInput = document.getElementById("adminPriceSoap");
        const lipP = PRODUCTS.find(p => p.id === "p-single");
        const creamP = PRODUCTS.find(p => p.id === "p-cream-single");
        const soapP = PRODUCTS.find(p => p.id === "p-soap-single");
        if (lipInput && lipP) lipInput.value = lipP.price;
        if (creamInput && creamP) creamInput.value = creamP.price;
        if (soapInput && soapP) soapInput.value = soapP.price;
      }

      function syncPriceBadges() {
        document.querySelectorAll("[data-price-pid]").forEach((el) => {
          const prod = PRODUCTS.find((p) => p.id === el.getAttribute("data-price-pid"));
          if (prod) {
            el.textContent = Number.isInteger(prod.price) ? String(prod.price) : prod.price.toFixed(2);
          }
        });
      }

      function applyPrices(priceMap, persist = true) {
        if (!priceMap || typeof priceMap !== "object") return;
        let changed = false;
        PRODUCTS.forEach((p) => {
          const val = Number(priceMap[p.id]);
          if (!isNaN(val) && val > 0 && p.price !== val) {
            p.price = val;
            changed = true;
          }
        });
        if (persist) {
          try {
            const snapshot = {};
            PRODUCTS.forEach((p) => { snapshot[p.id] = p.price; });
            localStorage.setItem(PRICES_STORAGE_KEY, JSON.stringify(snapshot));
          } catch (e) {}
        }
        syncAdminPriceInputs();
        syncPriceBadges();
        if (changed) {
          renderProducts();
          renderWishlist();
          renderSearch(document.getElementById("searchInput") ? document.getElementById("searchInput").value : "");
          updateTrayPriceLabels();
        }
      }

      function syncAdminDescInputs() {
        const lipEl = document.getElementById("adminDescLip");
        const creamEl = document.getElementById("adminDescCream");
        const soapEl = document.getElementById("adminDescSoap");
        const lipP = PRODUCTS.find(p => p.id === "p-single");
        const creamP = PRODUCTS.find(p => p.id === "p-cream-single");
        const soapP = PRODUCTS.find(p => p.id === "p-soap-single");
        if (lipEl && lipP) lipEl.value = lipP.specs;
        if (creamEl && creamP) creamEl.value = creamP.specs;
        if (soapEl && soapP) soapEl.value = soapP.specs;
      }

      function applyDescriptions(descMap, persist = true) {
        if (!descMap || typeof descMap !== "object") return;
        let changed = false;
        PRODUCTS.forEach((p) => {
          if (typeof descMap[p.id] === "string") {
            const val = descMap[p.id].trim();
            if (val && p.specs !== val) {
              p.specs = val;
              changed = true;
            }
          }
        });
        if (persist) {
          try {
            const snapshot = {};
            PRODUCTS.forEach((p) => { snapshot[p.id] = p.specs; });
            localStorage.setItem(DESCS_STORAGE_KEY, JSON.stringify(snapshot));
          } catch (e) {}
        }
        syncAdminDescInputs();
        if (changed) {
          renderProducts();
          renderSearch(document.getElementById("searchInput") ? document.getElementById("searchInput").value : "");
        }
      }

      try {
        const cachedPrices = localStorage.getItem(PRICES_STORAGE_KEY);
        if (cachedPrices) applyPrices(JSON.parse(cachedPrices), false);
      } catch (e) {}
      try {
        const cachedDescs = localStorage.getItem(DESCS_STORAGE_KEY);
        if (cachedDescs) applyDescriptions(JSON.parse(cachedDescs), false);
      } catch (e) {}
      syncAdminPriceInputs();
      syncAdminDescInputs();
      syncPriceBadges();

      loadEventState();
      renderHero();
      initTray();
      renderProducts();
      renderLineup();
      renderSnowCream();
      renderFrozenSoap();
      renderFreeEvent();
      updateTrayPriceLabels();

      function syncRemoteStateForCurrentUser() {
        if (!(window.BoboGasAPI && window.BoboGasAPI.isConfigured() && typeof window.BoboGasAPI.fetchState === "function")) {
          return;
        }
        window.BoboGasAPI.fetchState(eventState.currentUser)
          .then((res) => {
            if (!res || !res.ok) return;
            if (res.prices) applyPrices(res.prices, true);
            if (res.descriptions) applyDescriptions(res.descriptions, true);
            if (Object.prototype.hasOwnProperty.call(res, "fridayWinners")) {
              eventState.fridayWinners = res.fridayWinners || null;
            }
            if (!res.claimed) {
              saveEventState();
              renderFreeEvent();
              return;
            }
            eventState.claimed = Object.assign({}, res.claimed);
            if (eventState.currentUser) {
              const localUser = eventState.users[eventState.currentUser] || {};
              if (res.myUser) {
                eventState.users[eventState.currentUser] = {
                  name: res.myUser.name || localUser.name || eventState.currentUser,
                  numbers: Array.isArray(res.myUser.numbers) ? res.myUser.numbers.slice() : [],
                  bonusUnlocked: Boolean(res.myUser.bonusUnlocked),
                  extraGasDraws: localUser.extraGasDraws || 0
                };
              } else {
                eventState.users[eventState.currentUser] = {
                  name: localUser.name || eventState.currentUser,
                  numbers: [],
                  bonusUnlocked: false,
                  extraGasDraws: localUser.extraGasDraws || 0
                };
              }
            }
            if (res.users && typeof res.users === "object") {
              Object.keys(res.users).forEach((accId) => {
                const remoteUser = res.users[accId];
                const localUser = eventState.users[accId] || {};
                eventState.users[accId] = {
                  name: remoteUser.name || localUser.name || accId,
                  numbers: Array.isArray(remoteUser.numbers) ? remoteUser.numbers : (localUser.numbers || []),
                  bonusUnlocked: Boolean(remoteUser.bonusUnlocked || localUser.bonusUnlocked),
                  extraGasDraws: localUser.extraGasDraws || 0
                };
              });
            }
            saveEventState();
            renderFreeEvent();
          })
          .catch(() => {});
      }
      syncRemoteStateForCurrentUser();

      let loginRole = "student";
      const roleToggleBar = document.getElementById("roleToggleBar");
      const loginFormEl = document.getElementById("eventLoginForm");
      const roleStudentBtn = document.getElementById("roleStudentBtn");
      const roleTeacherBtn = document.getElementById("roleTeacherBtn");
      const accInput = document.getElementById("eventAccountInput");
      const nickInput = document.getElementById("eventNickInput");

      function setLoginRole(role) {
        loginRole = role;
        if (roleToggleBar) roleToggleBar.dataset.role = role;
        if (loginFormEl) loginFormEl.classList.toggle("is-teacher", role === "teacher");
        if (roleStudentBtn && roleTeacherBtn) {
          roleStudentBtn.classList.toggle("is-active", role === "student");
          roleTeacherBtn.classList.toggle("is-active", role === "teacher");
        }
        if (accInput && nickInput) {
          if (role === "teacher") {
            accInput.required = false;
            accInput.disabled = true;
            accInput.value = "";
            nickInput.placeholder = "輸入老師全名（例：李大文）";
          } else {
            accInput.required = true;
            accInput.disabled = false;
            nickInput.placeholder = "輸入名字（例：陳大文）";
          }
        }
      }

      if (roleStudentBtn) roleStudentBtn.addEventListener("click", () => setLoginRole("student"));
      if (roleTeacherBtn) roleTeacherBtn.addEventListener("click", () => setLoginRole("teacher"));

      function isValidHumanName(s) {
        if (!s || s.length < 2 || s.length > 16) return false;
        if (/\d/.test(s)) return false;
        if (/^(.)\1+$/.test(s)) return false;
        if (!/[A-Za-z\u4e00-\u9fff]/.test(s)) return false;
        return true;
      }

      document.getElementById("eventLoginForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const classVal = accInput.value.trim();
        const nameVal = nickInput.value.trim();
        if (loginRole === "student" && (!classVal || !nameVal)) {
          showToast("學生請完整填寫班級與名字！");
          return;
        }
        if (loginRole === "teacher" && !nameVal) {
          showToast("請輸入老師全名！");
          return;
        }
        if (!isValidHumanName(nameVal)) {
          showToast("請輸入真實有效的姓名（至少 2 字，不可含數字或重複字元）！");
          return;
        }
        const rawId = loginRole === "teacher" ? `老師-${nameVal}` : `${classVal}-${nameVal}`;
        const normRaw = rawId.replace(/\s+/g, "").toUpperCase();
        const existingKey = Object.keys(eventState.users || {}).find(
          (k) => k.replace(/\s+/g, "").toUpperCase() === normRaw
        );
        const accountKey = existingKey || rawId;
        const displayName = loginRole === "teacher" ? `${nameVal}（老師）` : `${nameVal}（學生）`;
        if (!eventState.users[accountKey]) {
          eventState.users[accountKey] = { name: displayName, numbers: [], bonusUnlocked: false };
        } else {
          eventState.users[accountKey].name = displayName;
        }
        eventState.currentUser = accountKey;
        saveEventState();
        accInput.value = "";
        nickInput.value = "";
        renderFreeEvent();
        syncRemoteStateForCurrentUser();
        showToast(`歡迎 ${eventState.users[accountKey].name} 登入聖蛋活動！`);
      });

      document.getElementById("eventLogoutBtn").addEventListener("click", () => {
        eventState.currentUser = null;
        saveEventState();
        renderFreeEvent();
        showToast("已登出目前帳號，可切換其他帳號登入");
      });

      async function showMyAccountNumbersModal() {
        const currentAcc = eventState.currentUser;
        if (!currentAcc) {
          showToast("請先登入帳號再查看號碼！");
          return;
        }
        const btn = document.getElementById("checkMyNumbersBtn");
        const origTxt = btn ? btn.textContent : "";
        if (btn) {
          btn.disabled = true;
          btn.textContent = "查詢中...";
        }
        try {
          if (window.BoboGasAPI && window.BoboGasAPI.isConfigured() && typeof window.BoboGasAPI.fetchState === "function") {
            try {
              const res = await window.BoboGasAPI.fetchState(currentAcc);
              if (res && res.ok) {
                if (Object.prototype.hasOwnProperty.call(res, "fridayWinners")) {
                  eventState.fridayWinners = res.fridayWinners || null;
                }
                if (res.claimed) {
                  eventState.claimed = Object.assign({}, res.claimed);
                }
                const localUser = eventState.users[currentAcc] || {};
                if (res.myUser) {
                  eventState.users[currentAcc] = {
                    name: res.myUser.name || localUser.name || currentAcc,
                    numbers: Array.isArray(res.myUser.numbers) ? res.myUser.numbers.slice() : [],
                    bonusUnlocked: Boolean(res.myUser.bonusUnlocked),
                    extraGasDraws: localUser.extraGasDraws || 0
                  };
                } else {
                  eventState.users[currentAcc] = {
                    name: localUser.name || currentAcc,
                    numbers: [],
                    bonusUnlocked: false,
                    extraGasDraws: localUser.extraGasDraws || 0
                  };
                }
                saveEventState();
                renderFreeEvent();
              }
            } catch (e) {}
          }

          const user = getCurrentEventUser();
          const nums = (user && Array.isArray(user.numbers)) ? user.numbers : [];
          const maxDraws = getUserMaxDraws(user);
          const left = Math.max(0, maxDraws - nums.length);
          const w = eventState.fridayWinners;

          let winText = "星期五下午（2026-12-18）開獎後將自動比對結果。";
          if (w) {
            const hits = [];
            if (nums.includes(w.lip)) hits.push(`潤唇膏盲盒 (#${String(w.lip).padStart(2, "0")})`);
            if (nums.includes(w.cream)) hits.push(`雪花膏盲盒 (#${String(w.cream).padStart(2, "0")})`);
            if (nums.includes(w.soap)) hits.push(`凍結的嘟嘟鹿皂中皂 (#${String(w.soap).padStart(2, "0")})`);
            winText = hits.length
              ? `恭喜中獎！抽中：${hits.join("、")}，請於 12/18 下課後 30 分鐘內至四樓走廊攤位兌換！`
              : "本次開獎結果尚未對中你的號碼，感謝支持校園義賣！";
          }

          const modal = document.getElementById("detailModal");
          const content = document.getElementById("detailContent");
          content.innerHTML = `
            <div class="p-6 sm:p-8 text-center">
              <div class="flex items-center justify-between mb-3">
                <span class="bobo-red text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-xs">MY LUCKY NUMBERS</span>
                <button type="button" id="closeMyNumsXBtn" class="text-neutral-400 hover:text-neutral-900 font-bold">✕</button>
              </div>
              <h3 class="text-lg font-black text-neutral-950">${escapeHtml((user && user.name) || currentAcc)}</h3>
              <p class="text-xs text-neutral-500 mt-0.5">帳號識別：${escapeHtml(currentAcc)} · 剩餘抽獎次數：<strong>${left}</strong></p>

              <div class="my-5 flex flex-wrap items-center justify-center gap-3">
                ${nums.length
                  ? nums.map(n => `
                    <div class="w-20 h-20 rounded-2xl bobo-navy border-2 border-amber-400 flex flex-col items-center justify-center shadow-md">
                      <span class="text-[9px] font-bold text-amber-300 uppercase">NO.</span>
                      <span class="text-3xl font-black text-white tabular-nums">${String(n).padStart(2, "0")}</span>
                    </div>`).join("")
                  : `<div class="py-4 px-6 rounded-xl bg-neutral-100 text-neutral-500 text-xs font-bold">此帳號尚未抽取任何幸運號碼</div>`}
              </div>

              <div class="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-950 mb-5">${escapeHtml(winText)}</div>

              <div class="flex flex-wrap items-center justify-center gap-2.5">
                <button type="button" id="jumpWallFromModalBtn" class="border border-neutral-300 hover:bg-neutral-100 text-neutral-800 text-xs font-extrabold px-5 py-2.5 rounded-full transition-colors">
                  在 1–100 號碼牆查看
                </button>
                <button type="button" id="closeMyNumsBtn" class="bobo-red hover:bg-red-700 text-white text-xs font-extrabold px-6 py-2.5 rounded-full transition-colors">
                  關閉
                </button>
              </div>
            </div>
          `;
          modal.classList.remove("hidden");
          document.getElementById("closeMyNumsXBtn").addEventListener("click", () => modal.classList.add("hidden"));
          document.getElementById("closeMyNumsBtn").addEventListener("click", () => modal.classList.add("hidden"));
          document.getElementById("jumpWallFromModalBtn").addEventListener("click", () => {
            modal.classList.add("hidden");
            const wallPanel = document.getElementById("eventNumberWallPanel");
            if (wallPanel) {
              wallPanel.classList.remove("hidden");
              updateNumberWallToggleLabel();
              wallPanel.scrollIntoView({ behavior: "smooth", block: "center" });
            }
          });
        } finally {
          if (btn) {
            btn.disabled = false;
            btn.textContent = origTxt || "查看我的號碼";
          }
        }
      }

      const checkMyNumsBtn = document.getElementById("checkMyNumbersBtn");
      if (checkMyNumsBtn) {
        checkMyNumsBtn.addEventListener("click", showMyAccountNumbersModal);
      }

      document.getElementById("eventDrawBtn").addEventListener("click", handleEventDraw);
      const hiddenFridayBtn = document.getElementById("eventFridayDrawBtn");
      if (hiddenFridayBtn) {
        hiddenFridayBtn.addEventListener("click", () => {
          if (!adminAuth) {
            showToast("僅限管理員於後台執行開獎！");
            return;
          }
          handleFridayDraw(adminAuth);
        });
      }

      document.getElementById("eventRedeemForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const codeInput = document.getElementById("eventCodeInput");
        const code = codeInput.value.trim().toUpperCase();
        if (!code) return;

        if (window.BoboGasAPI && window.BoboGasAPI.isConfigured()) {
          const submitBtn = e.currentTarget.querySelector('button[type="submit"]');
          const origBtnText = submitBtn ? submitBtn.textContent : "";
          if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = "驗證中...";
          }
          try {
            const res = await window.BoboGasAPI.verifyCode(code);
            if (!res || !res.ok || !res.valid) {
              showToast((res && res.message) || "兌換碼無效或已被使用");
              return;
            }
            if (!getCurrentEventUser()) {
              if (!eventState.users[code]) {
                eventState.users[code] = { name: "兌換碼用戶", numbers: [], bonusUnlocked: false, extraGasDraws: 0 };
              }
              eventState.currentUser = code;
            }
            const activeUser = getCurrentEventUser();
            verifiedGasCode = code;
            if (!activeUser.bonusUnlocked) {
              activeUser.bonusUnlocked = true;
            } else if (activeUser.numbers.length >= getUserMaxDraws(activeUser)) {
              activeUser.extraGasDraws = (activeUser.extraGasDraws || 0) + 1;
            }
            codeInput.value = "";
            saveEventState();
            renderFreeEvent();
            showToast("兌換碼驗證通過！請點擊上方按鈕開始抽獎（抽出後自動核銷）");
          } catch (err) {
            showToast("無法連線至 GAS 驗證服務，請稍後再試");
          } finally {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = origBtnText;
            }
          }
          return;
        }

        const user = getCurrentEventUser();
        if (!user) {
          showToast("請先登入帳號再輸入消費核銷碼！");
          document.getElementById("eventAccountInput").focus();
          return;
        }
        if (user.bonusUnlocked) {
          showToast("此帳號已解鎖過已購加碼抽號資格囉！");
          return;
        }
        if (eventState.usedCodes.includes(code)) {
          showToast("這個消費核銷碼已經被使用過了！");
          return;
        }
        if (!eventState.validCodes.includes(code)) {
          showToast("無效的消費核銷碼，請確認後重新輸入！");
          return;
        }
        eventState.usedCodes.push(code);
        user.bonusUnlocked = true;
        saveEventState();
        codeInput.value = "";
        renderFreeEvent();
        showToast("核銷成功！已為你解鎖 +1 次已購加碼抽號資格！");
      });

      const genBoothBtn = document.getElementById("eventGenBoothCodeBtn");
      if (genBoothBtn) {
        genBoothBtn.addEventListener("click", () => {
          const code = generateOneTimeBoothCode();
          document.getElementById("eventGeneratedCodeVal").textContent = code;
          document.getElementById("eventGeneratedCodeBox").classList.remove("hidden");
          showToast(`已生成攤位一次性核銷碼：${code}`);
        });
      }

      const fillCodeBtn = document.getElementById("eventFillCodeBtn");
      if (fillCodeBtn) {
        fillCodeBtn.addEventListener("click", () => {
          const val = document.getElementById("eventGeneratedCodeVal").textContent.trim();
          if (val) document.getElementById("eventCodeInput").value = val;
        });
      }

      function updateNumberWallToggleLabel() {
        const panel = document.getElementById("eventNumberWallPanel");
        const label = document.getElementById("toggleNumberWallLabel");
        if (!panel || !label) return;
        const isOpen = !panel.classList.contains("hidden");
        label.textContent = isOpen ? "收起 1–100 號碼牆 ▴" : "點擊查看 1–100 號碼牆 ▾";
      }

      document.getElementById("toggleNumberWallBtn").addEventListener("click", () => {
        const panel = document.getElementById("eventNumberWallPanel");
        panel.classList.toggle("hidden");
        updateNumberWallToggleLabel();
      });
      document.getElementById("closeNumberWallBtn").addEventListener("click", () => {
        document.getElementById("eventNumberWallPanel").classList.add("hidden");
        updateNumberWallToggleLabel();
      });

      renderIPSection();
      renderCart();
      renderWishlist();
      renderSearch();
      refreshIcons();

      document.getElementById("closeRegionBtn").addEventListener("click", () => {
        document.getElementById("regionBar").classList.add("hidden");
      });
      document.getElementById("mobileMenuBtn").addEventListener("click", () => {
        document.getElementById("mobileMenu").classList.toggle("hidden");
      });
      document.querySelectorAll(".mobile-nav-link").forEach(a => {
        a.addEventListener("click", () => document.getElementById("mobileMenu").classList.add("hidden"));
      });

      document.getElementById("heroPrev").addEventListener("click", () => {
        state.heroIndex = (state.heroIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
        renderHero(true);
      });
      document.getElementById("heroNext").addEventListener("click", () => {
        state.heroIndex = (state.heroIndex + 1) % HERO_SLIDES.length;
        renderHero(true);
      });

      let heroTimer = setInterval(() => {
        state.heroIndex = (state.heroIndex + 1) % HERO_SLIDES.length;
        renderHero(true);
      }, 6000);
      const heroContainerEl = document.getElementById("heroContainer");
      if (heroContainerEl) {
        heroContainerEl.addEventListener("mouseenter", () => clearInterval(heroTimer));
        heroContainerEl.addEventListener("mouseleave", () => {
          clearInterval(heroTimer);
          heroTimer = setInterval(() => {
            state.heroIndex = (state.heroIndex + 1) % HERO_SLIDES.length;
            renderHero(true);
          }, 6000);
        });
      }
      const heroQuickAddBtn = document.getElementById("heroQuickAddBtn");
      if (heroQuickAddBtn) {
        heroQuickAddBtn.addEventListener("click", (e) => {
          addToCart(e.currentTarget.dataset.pid || "p-single");
        });
      }

      const trayModeLipBtn = document.getElementById("trayModeLipBtn");
      const trayModeCreamBtn = document.getElementById("trayModeCreamBtn");
      const goDrawLipBtn = document.getElementById("goDrawLipBtn");
      const goDrawCreamBtn = document.getElementById("goDrawCreamBtn");
      const goDrawSoapBtn = document.getElementById("goDrawSoapBtn");
      if (trayModeLipBtn) trayModeLipBtn.addEventListener("click", () => switchTrayMode("lip"));
      if (trayModeCreamBtn) trayModeCreamBtn.addEventListener("click", () => switchTrayMode("cream"));
      if (goDrawLipBtn) goDrawLipBtn.addEventListener("click", () => switchTrayMode("lip", true));
      if (goDrawCreamBtn) goDrawCreamBtn.addEventListener("click", () => switchTrayMode("cream", true));
      if (goDrawSoapBtn) goDrawSoapBtn.addEventListener("click", () => openProductDetail("p-soap-single"));

      document.getElementById("shakeBoxBtn").addEventListener("click", handleShakeBox);
      document.getElementById("unboxBtn").addEventListener("click", handleUnbox);
      document.getElementById("resetTrayBtn").addEventListener("click", () => {
        initTray();
        showToast("已換上一端全新的 12 盒未拆盲盒！");
      });
      const addAllUnboxedBtn = document.getElementById("addAllUnboxedBtn");
      if (addAllUnboxedBtn) {
        addAllUnboxedBtn.addEventListener("click", () => {
          if (!state.unboxed.length) {
            showToast("你還沒抽任何盲盒喔！");
            return;
          }
          const lipCount = state.unboxed.filter(x => x.series === "lip").length;
          const creamCount = state.unboxed.filter(x => x.series === "cream").length;
          const soapCount = state.unboxed.filter(x => x.series === "soap").length;
          if (lipCount) addToCart("p-single", lipCount);
          if (creamCount) addToCart("p-cream-single", creamCount);
          if (soapCount) addToCart("p-soap-single", soapCount);
        });
      }

      document.querySelectorAll(".cat-tab").forEach(tab => {
        tab.addEventListener("click", () => {
          state.activeCategory = tab.dataset.cat;
          document.querySelectorAll(".cat-tab").forEach(t => {
            const active = t.dataset.cat === state.activeCategory;
            t.className = `cat-tab px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${active ? 'bg-neutral-950 text-white' : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'}`;
          });
          renderProducts();
        });
      });

      const cartDrawer = document.getElementById("cartDrawer");
      const wishlistDrawer = document.getElementById("wishlistDrawer");
      const searchModal = document.getElementById("searchModal");
      const detailModal = document.getElementById("detailModal");
      const adminModal = document.getElementById("adminModal");

      // =========================================================================
      // ADMIN CONSOLE (Server-side GAS Auth)
      // =========================================================================
      let adminAuth = null;
      let adminActiveTab = "draws";
      let adminData = { codes: [], userDraws: [], results: [], stats: {} };
      let adminUtc8OffsetMin = 480;
      let adminTzChecked = false;

      function isDeviceUtcPlus8() {
        return new Date().getTimezoneOffset() === -480;
      }

      async function ensureAdminUtc8Timezone() {
        if (adminTzChecked) return adminUtc8OffsetMin;
        adminTzChecked = true;
        if (isDeviceUtcPlus8()) {
          adminUtc8OffsetMin = 480;
          return adminUtc8OffsetMin;
        }
        // Device is not UTC+8: query time API to confirm Asia/Macau (UTC+8) offset
        try {
          const r1 = await fetch("https://timeapi.io/api/time/current/zone?timeZone=Asia/Macau");
          if (r1.ok) {
            const d1 = await r1.json();
            if (d1 && d1.dateTime) {
              const apiWallMs = Date.parse(d1.dateTime.replace(/\.\d+$/, "") + "Z");
              if (!isNaN(apiWallMs)) {
                adminUtc8OffsetMin = Math.round((apiWallMs - Date.now()) / 60000);
                renderAdminTable();
                return adminUtc8OffsetMin;
              }
            }
          }
        } catch (e) {}
        try {
          const r2 = await fetch("https://worldtimeapi.org/api/timezone/Asia/Macau");
          if (r2.ok) {
            const d2 = await r2.json();
            if (typeof d2.raw_offset === "number") {
              adminUtc8OffsetMin = Math.round((d2.raw_offset + (d2.dst_offset || 0)) / 60);
              renderAdminTable();
              return adminUtc8OffsetMin;
            }
          }
        } catch (e) {}
        adminUtc8OffsetMin = 480;
        return adminUtc8OffsetMin;
      }

      function formatAdminTime(raw) {
        const s = String(raw == null ? "" : raw).trim();
        if (!s) return "-";
        // Already formatted as YYYY-MM-DD HH:mm:ss (Macau UTC+8)
        if (/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(:\d{2})?$/.test(s)) {
          return s;
        }
        // Google Sheets Date.toString() e.g. "Sun Dec 13 2026 20:30:00 GMT+0800 (...)" or "GMT+0000"
        const gmtMatch = s.match(/^[A-Za-z]{3}\s+([A-Za-z]{3})\s+(\d{1,2})\s+(\d{4})\s+(\d{2}:\d{2}:\d{2})\s+GMT([+-]\d{4})/);
        if (gmtMatch) {
          const months = { Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06", Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12" };
          const mm = months[gmtMatch[1]];
          const dd = gmtMatch[2].padStart(2, "0");
          const yyyy = gmtMatch[3];
          const hhmmss = gmtMatch[4];
          const tz = gmtMatch[5];
          // If GAS serialized a Macau wall-clock date or UTC+8 date, keep the wall-clock digits as UTC+8 without double +8
          if (tz === "+0800" || tz === "+0000") {
            return `${yyyy}-${mm}-${dd} ${hhmmss}`;
          }
        }
        const parsedMs = Date.parse(s);
        if (!isNaN(parsedMs)) {
          const offsetMs = (isDeviceUtcPlus8() ? 480 : adminUtc8OffsetMin) * 60000;
          const d = new Date(parsedMs + offsetMs);
          const pad = (n) => String(n).padStart(2, "0");
          return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;
        }
        return s;
      }

      function renderAdminWinnersBox() {
        const box = document.getElementById("adminWinnersBox");
        if (!box) return;
        const w = eventState.fridayWinners;
        if (!w) {
          box.innerHTML = "尚未執行開獎，點擊「立即開獎」將隨機抽出潤唇膏、雪花膏、皂中皂 3 位得獎號碼並比對得主。";
          return;
        }
        const findOwner = (num) => {
          const hit = (adminData.userDraws || []).find((d) => Number(d.number) === Number(num));
          if (hit) return `${escapeHtml(hit.nickname || hit.accountId)} (${escapeHtml(hit.accountId)})`;
          const localOwner = eventState.claimed[String(num)];
          if (localOwner) {
            const u = eventState.users[localOwner];
            return u ? `${escapeHtml(u.name)} (${escapeHtml(localOwner)})` : escapeHtml(localOwner);
          }
          return "尚無人抽中此號碼";
        };
        box.innerHTML =
          `<div><strong>最新開獎結果：</strong></div>` +
          `<div>• 潤唇膏盲盒：<strong>#${String(w.lip).padStart(2, "0")}</strong> → ${findOwner(w.lip)}</div>` +
          `<div>• 雪花膏盲盒：<strong>#${String(w.cream).padStart(2, "0")}</strong> → ${findOwner(w.cream)}</div>` +
          `<div>• 凍結的嘟嘟鹿皂中皂：<strong>#${String(w.soap).padStart(2, "0")}</strong> → ${findOwner(w.soap)}</div>`;
      }

      function renderAdminTable() {
        const wrap = document.getElementById("adminTableWrap");
        if (!wrap) return;
        if (adminActiveTab === "draws") {
          const rows = adminData.userDraws || [];
          if (!rows.length) {
            wrap.innerHTML = `<div class="p-6 text-center text-xs text-neutral-400">目前尚無任何用戶抽獎紀錄</div>`;
            return;
          }
          wrap.innerHTML = `
            <table class="admin-table">
              <thead><tr><th>時間</th><th>帳號</th><th>姓名</th><th>號碼</th><th>類型</th><th>兌換碼</th><th>操作</th></tr></thead>
              <tbody>
                ${rows.map((r) => `
                  <tr>
                    <td>${escapeHtml(formatAdminTime(r.time))}</td>
                    <td>${escapeHtml(r.accountId)}</td>
                    <td>${escapeHtml(r.nickname)}</td>
                    <td><strong>#${String(r.number).padStart(2, "0")}</strong></td>
                    <td>${escapeHtml(r.drawType)}</td>
                    <td>${escapeHtml(r.code || "-")}</td>
                    <td><button type="button" data-del-num="${Number(r.number)}" class="admin-del-draw-btn admin-btn-danger" style="padding:3px 10px;font-size:11px;">踢除</button></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>`;
          wrap.querySelectorAll(".admin-del-draw-btn").forEach((btn) => {
            btn.addEventListener("click", async () => {
              if (!adminAuth) return;
              const num = Number(btn.dataset.delNum);
              btn.disabled = true;
              btn.textContent = "刪除中...";
              try {
                if (window.BoboGasAPI && window.BoboGasAPI.isConfigured() && typeof window.BoboGasAPI.adminDeleteDraw === "function") {
                  const res = await window.BoboGasAPI.adminDeleteDraw(adminAuth.user, adminAuth.pass, num);
                  if (!res || !res.ok) {
                    const hint = res && res.reason === "UNKNOWN_ACTION"
                      ? "GAS 尚未更新版本，請先於 Apps Script 建立新版本部署！"
                      : ((res && res.message) || "踢除失敗");
                    showToast(hint);
                    btn.disabled = false;
                    btn.textContent = "踢除";
                    return;
                  }
                }
                delete eventState.claimed[String(num)];
                Object.keys(eventState.users || {}).forEach((k) => {
                  if (Array.isArray(eventState.users[k].numbers)) {
                    eventState.users[k].numbers = eventState.users[k].numbers.filter((n) => Number(n) !== num);
                  }
                });
                saveEventState();
                renderFreeEvent();
                await loadAdminData();
                showToast(`已踢除假帳號紀錄並釋出號碼 #${num}！`);
              } catch (err) {
                showToast("連線失敗，請稍後重試");
                btn.disabled = false;
                btn.textContent = "踢除";
              }
            });
          });
        } else if (adminActiveTab === "codes") {
          const rows = adminData.codes || [];
          if (!rows.length) {
            wrap.innerHTML = `<div class="p-6 text-center text-xs text-neutral-400">目前無兌換碼資料</div>`;
            return;
          }
          wrap.innerHTML = `
            <table class="admin-table">
              <thead><tr><th>#</th><th>兌換碼 (code)</th><th>狀態 (used)</th></tr></thead>
              <tbody>
                ${rows.map((c, idx) => `
                  <tr>
                    <td>${idx + 1}</td>
                    <td><strong>${escapeHtml(c.code)}</strong></td>
                    <td><span class="admin-badge ${c.used ? "is-used" : "is-avail"}">${c.used ? "已使用 (TRUE)" : "未使用 (FALSE)"}</span></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>`;
        } else {
          const rows = adminData.results || [];
          if (!rows.length) {
            wrap.innerHTML = `<div class="p-6 text-center text-xs text-neutral-400">目前尚無兌換碼核銷結果</div>`;
            return;
          }
          wrap.innerHTML = `
            <table class="admin-table">
              <thead><tr><th>時間</th><th>兌換碼</th><th>獎項</th></tr></thead>
              <tbody>
                ${rows.map((r) => `
                  <tr>
                    <td>${escapeHtml(formatAdminTime(r.time))}</td>
                    <td><strong>${escapeHtml(r.code)}</strong></td>
                    <td>${escapeHtml(r.prize)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>`;
        }
      }

      function renderAdminStats() {
        const s = adminData.stats || {};
        const totalDraws = s.totalDraws != null ? s.totalDraws : (adminData.userDraws || []).length;
        const uniqueUsers = s.uniqueAccounts != null ? s.uniqueAccounts : Object.keys(eventState.users || {}).length;
        const totalCodes = s.totalCodes != null ? s.totalCodes : (adminData.codes || []).length;
        const usedCodes = s.usedCodes != null ? s.usedCodes : (adminData.codes || []).filter((c) => c.used).length;
        document.getElementById("adminStatDraws").textContent = `${totalDraws} / 100`;
        document.getElementById("adminStatUsers").textContent = String(uniqueUsers);
        document.getElementById("adminStatUsedCodes").textContent = String(usedCodes);
        document.getElementById("adminStatAvailCodes").textContent = String(Math.max(0, totalCodes - usedCodes));
      }

      function buildLocalFallbackAdminData() {
        const localDraws = [];
        Object.keys(eventState.claimed || {}).forEach((numStr) => {
          const acc = eventState.claimed[numStr];
          const u = eventState.users[acc] || {};
          localDraws.push({
            time: "本地紀錄",
            accountId: acc,
            nickname: u.name || acc,
            number: Number(numStr),
            drawType: u.bonusUnlocked ? "LOCAL" : "FREE",
            code: ""
          });
        });
        const localCodes = (eventState.validCodes || []).map((c) => ({
          code: c,
          used: (eventState.usedCodes || []).includes(c)
        }));
        return {
          codes: localCodes,
          userDraws: localDraws,
          results: [],
          stats: {
            totalDraws: localDraws.length,
            uniqueAccounts: Object.keys(eventState.users || {}).length,
            totalCodes: localCodes.length,
            usedCodes: localCodes.filter((c) => c.used).length
          }
        };
      }

      async function loadAdminData() {
        ensureAdminUtc8Timezone();
        const noticeEl = document.getElementById("adminSourceNotice");
        if (!adminAuth) return;
        if (window.BoboGasAPI && window.BoboGasAPI.isConfigured() && typeof window.BoboGasAPI.adminFetchData === "function") {
          try {
            const res = await window.BoboGasAPI.adminFetchData(adminAuth.user, adminAuth.pass);
            if (res && res.ok) {
              adminData = {
                codes: res.codes || [],
                userDraws: res.userDraws || [],
                results: res.results || [],
                stats: res.stats || {}
              };
              if (res.prices) applyPrices(res.prices, true);
              if (res.descriptions) applyDescriptions(res.descriptions, true);
              if (Object.prototype.hasOwnProperty.call(res, "fridayWinners")) {
                eventState.fridayWinners = res.fridayWinners || null;
                saveEventState();
                renderFreeEvent();
              }
              if (noticeEl) noticeEl.classList.add("hidden");
              renderAdminStats();
              renderAdminTable();
              renderAdminWinnersBox();
              return;
            }
          } catch (err) {}
        }
        adminData = buildLocalFallbackAdminData();
        if (noticeEl) {
          noticeEl.textContent = "目前顯示本地快取數據（若要同步讀取 Google 試算表，請確認 GAS 已更新為最新部署版本）。";
          noticeEl.classList.remove("hidden");
        }
        renderAdminStats();
        renderAdminTable();
        renderAdminWinnersBox();
      }

      function openAdminModal() {
        if (!adminModal) return;
        adminModal.classList.remove("hidden");
        if (adminAuth) {
          document.getElementById("adminLoginView").classList.add("hidden");
          document.getElementById("adminDashboardView").classList.remove("hidden");
          loadAdminData();
        } else {
          document.getElementById("adminLoginView").classList.remove("hidden");
          document.getElementById("adminDashboardView").classList.add("hidden");
          document.getElementById("adminLoginErr").classList.add("hidden");
          document.getElementById("adminUserInput").focus();
        }
      }

      document.querySelectorAll(".open-admin-trigger").forEach((btn) => {
        btn.addEventListener("click", openAdminModal);
      });
      ["closeAdminLoginBtn", "closeAdminBtn", "adminOverlay"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener("click", () => adminModal.classList.add("hidden"));
      });

      document.getElementById("adminLoginForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const u = document.getElementById("adminUserInput").value.trim();
        const p = document.getElementById("adminPassInput").value;
        const errEl = document.getElementById("adminLoginErr");
        const submitBtn = e.currentTarget.querySelector('button[type="submit"]');
        const origTxt = submitBtn ? submitBtn.textContent : "";

        if (!u || !p) {
          errEl.textContent = "請輸入管理員帳號與密碼！";
          errEl.classList.remove("hidden");
          return;
        }
        if (!(window.BoboGasAPI && window.BoboGasAPI.isConfigured())) {
          errEl.textContent = "尚未設定 GAS API_URL，無法進行後台安全驗證！";
          errEl.classList.remove("hidden");
          return;
        }

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "安全驗證中...";
        }

        try {
          const res = await window.BoboGasAPI.adminFetchData(u, p);
          if (!res || !res.ok) {
            if (res && res.reason === "UNKNOWN_ACTION") {
              errEl.textContent = "GAS 尚未更新版本，請於 Apps Script 執行「管理部署作業 → 建立新版本 → 部署」！";
            } else {
              errEl.textContent = (res && res.message) || "管理員帳號或密碼錯誤，請重新輸入！";
            }
            errEl.classList.remove("hidden");
            return;
          }

          errEl.classList.add("hidden");
          adminAuth = { user: u, pass: p };
          adminData = {
            codes: res.codes || [],
            userDraws: res.userDraws || [],
            results: res.results || [],
            stats: res.stats || {}
          };
          if (res.prices) applyPrices(res.prices, true);
          if (res.descriptions) applyDescriptions(res.descriptions, true);
          if (Object.prototype.hasOwnProperty.call(res, "fridayWinners")) {
            eventState.fridayWinners = res.fridayWinners || null;
            saveEventState();
            renderFreeEvent();
          }
          const noticeEl = document.getElementById("adminSourceNotice");
          if (noticeEl) noticeEl.classList.add("hidden");

          document.getElementById("adminLoginView").classList.add("hidden");
          document.getElementById("adminDashboardView").classList.remove("hidden");
          document.getElementById("adminPassInput").value = "";
          renderAdminStats();
          renderAdminTable();
          renderAdminWinnersBox();
          showToast("已登入管理員後台");
        } catch (err) {
          errEl.textContent = "連線驗證服務失敗，請檢查網路後重試！";
          errEl.classList.remove("hidden");
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = origTxt;
          }
        }
      });

      document.getElementById("adminLogoutBtn").addEventListener("click", () => {
        adminAuth = null;
        document.getElementById("adminDashboardView").classList.add("hidden");
        document.getElementById("adminLoginView").classList.remove("hidden");
        showToast("已登出管理員後台");
      });

      document.getElementById("adminRefreshBtn").addEventListener("click", () => {
        loadAdminData();
        showToast("已重新讀取試算表數據");
      });

      document.querySelectorAll(".admin-tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          adminActiveTab = btn.dataset.tab;
          document.querySelectorAll(".admin-tab-btn").forEach((b) => {
            b.classList.toggle("is-active", b.dataset.tab === adminActiveTab);
          });
          renderAdminTable();
        });
      });

      document.getElementById("adminFridayDrawBtn").addEventListener("click", async () => {
        if (!adminAuth) return;
        const btn = document.getElementById("adminFridayDrawBtn");
        const origTxt = btn ? btn.textContent : "";
        if (btn) {
          btn.disabled = true;
          btn.textContent = "開獎寫入中...";
        }
        try {
          await handleFridayDraw(adminAuth);
          renderAdminWinnersBox();
        } finally {
          if (btn) {
            btn.disabled = false;
            btn.textContent = origTxt;
          }
        }
      });

      let pendingResetType = null;
      const confirmBar = document.getElementById("adminConfirmBar");
      const confirmMsgEl = document.getElementById("adminConfirmMsg");
      const confirmYesBtn = document.getElementById("adminConfirmYesBtn");
      const confirmNoBtn = document.getElementById("adminConfirmNoBtn");

      function promptAdminReset(type) {
        if (!adminAuth || !confirmBar || !confirmMsgEl) return;
        pendingResetType = type;
        confirmMsgEl.textContent =
          type === "draws"
            ? "確定要重置所有用戶抽獎紀錄與開獎結果嗎？此操作無法復原。"
            : type === "codes"
              ? "確定要將所有兌換碼重置為「未使用」嗎？"
              : "確定要重置全部抽獎結果與兌換碼狀態嗎？此操作無法復原。";
        confirmBar.classList.remove("hidden");
      }

      async function executeAdminReset() {
        if (!adminAuth || !pendingResetType) return;
        const type = pendingResetType;
        if (confirmYesBtn) {
          confirmYesBtn.disabled = true;
          confirmYesBtn.textContent = "重置中...";
        }

        try {
          if (window.BoboGasAPI && window.BoboGasAPI.isConfigured()) {
            let res = null;
            if (type === "draws") res = await window.BoboGasAPI.adminResetDraws(adminAuth.user, adminAuth.pass);
            else if (type === "codes") res = await window.BoboGasAPI.adminResetCodes(adminAuth.user, adminAuth.pass);
            else res = await window.BoboGasAPI.adminResetAll(adminAuth.user, adminAuth.pass);

            if (!res || !res.ok) {
              const hint = res && res.reason === "UNKNOWN_ACTION"
                ? "GAS 尚未更新至最新版本，請在 Apps Script 執行「管理部署作業 → 建立新版本 → 部署」！"
                : ((res && res.message) || "試算表重置失敗，請確認 GAS 已更新部署");
              showToast(hint);
              return;
            }
          }

          if (type === "draws" || type === "all") {
            eventState.claimed = {};
            eventState.fridayWinners = null;
            Object.keys(eventState.users || {}).forEach((k) => {
              eventState.users[k].numbers = [];
              eventState.users[k].extraGasDraws = 0;
            });
            const rollingEl = document.getElementById("eventRollingNum");
            if (rollingEl) rollingEl.textContent = "--";
          }
          if (type === "codes" || type === "all") {
            eventState.usedCodes = [];
            verifiedGasCode = null;
            Object.keys(eventState.users || {}).forEach((k) => {
              eventState.users[k].bonusUnlocked = false;
            });
          }
          if (type === "all") {
            try { localStorage.removeItem(EVENT_STORAGE_KEY); } catch (e) {}
          } else {
            saveEventState();
          }
          renderFreeEvent();
          await loadAdminData();
          showToast("重置完成！已同步更新試算表與頁面狀態");
        } catch (err) {
          showToast("連線 GAS 重置失敗，請稍後重試");
        } finally {
          pendingResetType = null;
          if (confirmBar) confirmBar.classList.add("hidden");
          if (confirmYesBtn) {
            confirmYesBtn.disabled = false;
            confirmYesBtn.textContent = "確認執行";
          }
        }
      }

      if (confirmYesBtn) confirmYesBtn.addEventListener("click", executeAdminReset);
      if (confirmNoBtn) confirmNoBtn.addEventListener("click", () => {
        pendingResetType = null;
        if (confirmBar) confirmBar.classList.add("hidden");
      });

      document.getElementById("adminResetDrawsBtn").addEventListener("click", () => promptAdminReset("draws"));
      document.getElementById("adminResetCodesBtn").addEventListener("click", () => promptAdminReset("codes"));
      document.getElementById("adminResetAllBtn").addEventListener("click", () => promptAdminReset("all"));

      const savePricesBtn = document.getElementById("adminSavePricesBtn");
      if (savePricesBtn) {
        savePricesBtn.addEventListener("click", async () => {
          if (!adminAuth) return;
          const lipVal = Number(document.getElementById("adminPriceLip").value);
          const creamVal = Number(document.getElementById("adminPriceCream").value);
          const soapVal = Number(document.getElementById("adminPriceSoap").value);
          if (isNaN(lipVal) || lipVal <= 0 || isNaN(creamVal) || creamVal <= 0 || isNaN(soapVal) || soapVal <= 0) {
            showToast("請輸入大於 0 的有效定價數字！");
            return;
          }
          const newPrices = {
            "p-single": Math.round(lipVal * 100) / 100,
            "p-cream-single": Math.round(creamVal * 100) / 100,
            "p-soap-single": Math.round(soapVal * 100) / 100
          };
          const origTxt = savePricesBtn.textContent;
          savePricesBtn.disabled = true;
          savePricesBtn.textContent = "儲存中...";
          try {
            if (window.BoboGasAPI && window.BoboGasAPI.isConfigured() && typeof window.BoboGasAPI.adminUpdatePrices === "function") {
              const res = await window.BoboGasAPI.adminUpdatePrices(adminAuth.user, adminAuth.pass, newPrices);
              if (!res || !res.ok) {
                const hint = res && res.reason === "UNKNOWN_ACTION"
                  ? "GAS 尚未更新版本，請於 Apps Script 執行「管理部署作業 → 建立新版本 → 部署」！"
                  : ((res && res.message) || "寫入定價失敗，請稍後重試");
                showToast(hint);
                return;
              }
              applyPrices(res.prices || newPrices, true);
              showToast(res.message || "商品定價已更新並同步至 Google 試算表！");
            } else {
              applyPrices(newPrices, true);
              showToast("已更新本地商品定價！");
            }
          } catch (err) {
            showToast("連線 GAS 更新定價失敗，請稍後重試");
          } finally {
            savePricesBtn.disabled = false;
            savePricesBtn.textContent = origTxt;
          }
        });
      }

      const saveDescsBtn = document.getElementById("adminSaveDescsBtn");
      if (saveDescsBtn) {
        saveDescsBtn.addEventListener("click", async () => {
          if (!adminAuth) return;
          const lipDesc = (document.getElementById("adminDescLip")?.value || "").trim().slice(0, 500);
          const creamDesc = (document.getElementById("adminDescCream")?.value || "").trim().slice(0, 500);
          const soapDesc = (document.getElementById("adminDescSoap")?.value || "").trim().slice(0, 500);
          if (!lipDesc || !creamDesc || !soapDesc) {
            showToast("商品描述不可為空，請填寫完整內容！");
            return;
          }
          const newDescs = {
            "p-single": lipDesc,
            "p-cream-single": creamDesc,
            "p-soap-single": soapDesc
          };
          const origTxt = saveDescsBtn.textContent;
          saveDescsBtn.disabled = true;
          saveDescsBtn.textContent = "儲存中...";
          try {
            if (window.BoboGasAPI && window.BoboGasAPI.isConfigured() && typeof window.BoboGasAPI.adminUpdateDescriptions === "function") {
              const res = await window.BoboGasAPI.adminUpdateDescriptions(adminAuth.user, adminAuth.pass, newDescs);
              if (!res || !res.ok) {
                const hint = res && res.reason === "UNKNOWN_ACTION"
                  ? "GAS 尚未更新版本，請於 Apps Script 執行「管理部署作業 → 建立新版本 → 部署」！"
                  : ((res && res.message) || "寫入商品描述失敗，請稍後重試");
                showToast(hint);
                return;
              }
              applyDescriptions(res.descriptions || newDescs, true);
              showToast(res.message || "商品描述已更新並同步至 Google 試算表！");
            } else {
              applyDescriptions(newDescs, true);
              showToast("已更新本地商品描述！");
            }
          } catch (err) {
            showToast("連線 GAS 更新商品描述失敗，請稍後重試");
          } finally {
            saveDescsBtn.disabled = false;
            saveDescsBtn.textContent = origTxt;
          }
        });
      }

      const openCartBtn = document.getElementById("openCartBtn");
      const closeCartBtn = document.getElementById("closeCartBtn");
      const cartOverlay = document.getElementById("cartOverlay");
      const checkoutBtn = document.getElementById("checkoutBtn");
      if (openCartBtn && cartDrawer) openCartBtn.addEventListener("click", () => cartDrawer.classList.remove("hidden"));
      if (closeCartBtn && cartDrawer) closeCartBtn.addEventListener("click", () => cartDrawer.classList.add("hidden"));
      if (cartOverlay && cartDrawer) cartOverlay.addEventListener("click", () => cartDrawer.classList.add("hidden"));
      if (checkoutBtn) checkoutBtn.addEventListener("click", openCheckoutModal);

      document.getElementById("openWishlistBtn").addEventListener("click", () => wishlistDrawer.classList.remove("hidden"));
      document.getElementById("closeWishlistBtn").addEventListener("click", () => wishlistDrawer.classList.add("hidden"));
      document.getElementById("wishlistOverlay").addEventListener("click", () => wishlistDrawer.classList.add("hidden"));

      document.getElementById("openSearchBtn").addEventListener("click", () => {
        searchModal.classList.remove("hidden");
        document.getElementById("searchInput").focus();
      });
      document.getElementById("closeSearchBtn").addEventListener("click", () => searchModal.classList.add("hidden"));
      document.getElementById("searchOverlay").addEventListener("click", () => searchModal.classList.add("hidden"));
      document.getElementById("searchInput").addEventListener("input", (e) => renderSearch(e.target.value));
      document.getElementById("detailOverlay").addEventListener("click", () => detailModal.classList.add("hidden"));

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          searchModal.classList.add("hidden");
          detailModal.classList.add("hidden");
          if (cartDrawer) cartDrawer.classList.add("hidden");
          wishlistDrawer.classList.add("hidden");
          if (adminModal) adminModal.classList.add("hidden");
        }
      });

      const newsletterForm = document.getElementById("newsletterForm");
      if (newsletterForm) {
        newsletterForm.addEventListener("submit", (e) => {
          e.preventDefault();
          const input = document.getElementById("newsletterEmail");
          if (input && input.value.trim()) {
            showToast(`已登記 ${input.value.trim()} 接收 BOBO MART 補貨通知！`);
            input.value = "";
          }
        });
      }
    });