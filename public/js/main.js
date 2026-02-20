// 日报数据
const briefData = {
    "2026-02-20": {
        date: "2026年2月20日",
        updateTime: "2026-02-20 08:04",
        categories: [
            {
                id: "ai",
                name: "AI科技动态",
                icon: "🤖",
                items: [
                    {
                        title: "DeepSeek-V3更新：推理能力再提升",
                        desc: "DeepSeek发布V3模型更新，编程和数学推理能力显著增强，API价格保持稳定",
                        url: "https://www.deepseek.com/"
                    },
                    {
                        title: "Claude 3.7 Sonnet发布：混合推理模型",
                        desc: "Anthropic发布Claude 3.7 Sonnet，支持标准模式和扩展思考模式，代码能力大幅提升",
                        url: "https://www.anthropic.com/news/claude-3-7-sonnet"
                    },
                    {
                        title: "OpenAI GPT-4.5研发进展曝光",
                        desc: "Sam Altman透露GPT-4.5（代号Orion）即将发布，将是最后一个非思维链模型",
                        url: "https://openai.com/blog"
                    }
                ]
            },
            {
                id: "ecommerce",
                name: "跨境电商",
                icon: "🛒",
                items: [
                    {
                        title: "TikTok Shop英国跨境POP开放入驻",
                        desc: "TikTok Shop英区跨境自运营(POP)预计2月26日正式开放入驻，新商激励政策公布",
                        url: "https://seller.tiktokglobalshop.com/"
                    },
                    {
                        title: "亚马逊2025年FBA费用调整生效",
                        desc: "2月起亚马逊执行新FBA费用标准，低库存费、退货处理费有调整",
                        url: "https://sellercentral.amazon.com/"
                    },
                    {
                        title: "Temu欧盟站点扩张计划",
                        desc: "Temu计划2025年在欧盟新增5个站点，半托管模式成为跨境新趋势",
                        url: "https://www.temu.com/"
                    }
                ]
            },
            {
                id: "product",
                name: "产品/创业",
                icon: "💡",
                items: [
                    {
                        title: "AI Agent创业赛道热度攀升",
                        desc: "2025年AI Agent成为创投热点，垂直领域Agent更受资本青睐",
                        url: "https://www.36kr.com/"
                    },
                    {
                        title: "独立开发者出海：工具型SaaS更易变现",
                        desc: "2025年出海趋势观察，小工具+订阅模式成为独立开发者首选",
                        url: "https://www.woshipm.com/"
                    },
                    {
                        title: "产品方法论：AI时代的PMF新定义",
                        desc: "AI原生产品的市场适配逻辑与传统软件有何不同",
                        url: "https://zhuanlan.zhihu.com/"
                    }
                ]
            }
        ]
    },
    "2026-02-18": {
        date: "2026年2月18日",
        updateTime: "2026-02-18 08:00",
        categories: [
            {
                id: "ai",
                name: "AI科技动态",
                icon: "🤖",
                items: [
                    {
                        title: "回顾2025年：人工智能领域有哪些最值得关注的议题？",
                        desc: "世界经济论坛发布2025年AI领域重要议题回顾，涵盖AI治理、能源挑战、监管沙盒等",
                        url: "https://cn.weforum.org/stories/2026/01/the-top-ai-stories-from-2025-cn/"
                    },
                    {
                        title: "2025年人工智能四大发展趋势",
                        desc: "DeepSeek-R1开源模型崛起，中国AI强势占据第二席，推理模型取得重大突破",
                        url: "http://www.news.cn/liangzi/20260107/cc829b2b09b9403099eaabb676be9acc/c.html"
                    },
                    {
                        title: "2025年六大AI趋势展望 - Microsoft Research",
                        desc: "AI代理将拥有更高自主性，小语言模型性能提升，AI助力科学研究突破",
                        url: "https://www.microsoft.com/en-us/research/articles/6-ai-trends-in-2025/"
                    }
                ]
            },
            {
                id: "ecommerce",
                name: "跨境电商",
                icon: "🛒",
                items: [
                    {
                        title: "TikTok Shop跨境电商卖家必读：2025年政策解读",
                        desc: "墨西哥、巴西、日本站相继上线，欧盟东南亚入驻限制放宽",
                        url: "https://www.eccang.com/news/4546"
                    },
                    {
                        title: "2025跨境十字路口，传统电商向左，TikTok Shop向右",
                        desc: "TikTok Shop英区跨境自运营(POP)预计2月26日正式开放入驻",
                        url: "https://zhuanlan.zhihu.com/p/26588113708"
                    },
                    {
                        title: "美国市场TikTok Shop政策更新",
                        desc: "跨境自运营新商启航激励政策解读",
                        url: "https://docs.feishu.cn/v/wiki/ICT4wxsqQicYCWkLEAicv9bRn1g/at"
                    }
                ]
            },
            {
                id: "product",
                name: "产品/创业",
                icon: "💡",
                items: [
                    {
                        title: "不投广告也能把App做出海：独立开发者的冷启动实战路线",
                        desc: "2025年App出海新思路，不靠广告靠内容和社区",
                        url: "https://www.woshipm.com/operate/6307088.html"
                    },
                    {
                        title: "产品经理的'AI+创业'指南，一人顶一个团队",
                        desc: "硅谷流行的'一人企业'模式，极简组织结构降低对外依赖",
                        url: "https://blog.csdn.net/weixin_42610673/article/details/156388529"
                    },
                    {
                        title: "从产品经理到开源作者：我的技术创业心路历程",
                        desc: "大龄产品经理技术创业转型，从开源项目到AI时代重构",
                        url: "https://zhuanlan.zhihu.com/p/1926613608294496072"
                    }
                ]
            }
        ]
    },
    "2026-02-17": {
        date: "2026年2月17日",
        updateTime: "2026-02-17 17:35",
        categories: [
            {
                id: "ai",
                name: "AI科技动态",
                icon: "🤖",
                items: [
                    {
                        title: "2025年10月19日全球AI前沿动态",
                        desc: "国内讯飞星火、蚂蚁Ling-1T等模型突破，字节Self-Forcing++实现4分钟长视频生成",
                        url: "https://blog.csdn.net/ld326/article/details/153597090"
                    },
                    {
                        title: "回顾2025年：人工智能领域最值得关注的议题",
                        desc: "世界经济论坛发布2025年AI领域重要议题回顾",
                        url: "https://cn.weforum.org/stories/2026/01/the-top-ai-stories-from-2025-cn/"
                    },
                    {
                        title: "2025年人工智能四大发展趋势",
                        desc: "据《时代》双周刊报道，AI在2025年的四大发展趋势解读",
                        url: "http://www.news.cn/liangzi/20260107/cc829b2b09b9403099eaabb676be9acc/c.html"
                    }
                ]
            },
            {
                id: "ecommerce",
                name: "跨境电商",
                icon: "🛒",
                items: [
                    {
                        title: "TikTok Shop 加强内容质量管控",
                        desc: "2025年跨境卖家合规运营新规解读与应对策略",
                        url: "https://www.ingstart.com/blog/29319.html"
                    },
                    {
                        title: "2025 TikTok Shop入驻全流程及注意事项",
                        desc: "飞跨浏览器整理的跨境入驻指南",
                        url: "https://www.feikua.net/knowledge/1037.html"
                    },
                    {
                        title: "跨境电商新风口：2025年TikTok Shop发展趋势解读",
                        desc: "2025年TikTok Shop全球GMV突破232亿美元，覆盖17个站点",
                        url: "https://www.kuajingyan.com/article/29842"
                    }
                ]
            },
            {
                id: "product",
                name: "产品/创业",
                icon: "💡",
                items: [
                    {
                        title: "独立开发者的2025：我为什么还在做客服系统",
                        desc: "在2025年，投入到一个看起来并不'性感'的方向——客服系统的思考",
                        url: "https://www.cnblogs.com/sheng_chao/p/19431954"
                    },
                    {
                        title: "产品经理的'AI+创业'指南，一人顶一个团队",
                        desc: "硅谷和独立开发者圈子正在流行的'一人企业'模式",
                        url: "https://blog.csdn.net/weixin_42610673/article/details/156388529"
                    },
                    {
                        title: "从产品经理到开源作者：我的技术创业心路历程",
                        desc: "大龄产品经理的技术创业转型，从开源项目到AI时代重构",
                        url: "https://zhuanlan.zhihu.com/p/1926613608294496072"
                    }
                ]
            }
        ]
    },
    "2026-02-16": {
        date: "2026年2月16日",
        updateTime: "2026-02-16 08:00",
        categories: [
            {
                id: "ai",
                name: "AI科技动态",
                icon: "🤖",
                items: [
                    {
                        title: "OpenAI发布GPT-4 Turbo新版本",
                        desc: "性能提升，成本降低，支持更长上下文",
                        url: "https://openai.com/blog"
                    },
                    {
                        title: "Claude 3.5即将发布新功能",
                        desc: "代码能力和推理能力大幅提升",
                        url: "https://anthropic.com"
                    }
                ]
            },
            {
                id: "ecommerce",
                name: "跨境电商",
                icon: "🛒",
                items: [
                    {
                        title: "亚马逊Prime Day日期公布",
                        desc: "卖家开始备货，这几类产品有望爆发",
                        url: "https://sellercentral.amazon.com"
                    },
                    {
                        title: "Temu全球扩张加速",
                        desc: "新增多个欧洲站点，跨境卖家新机会",
                        url: "https://temu.com"
                    }
                ]
            },
            {
                id: "product",
                name: "产品/创业",
                icon: "💡",
                items: [
                    {
                        title: "独立开发者月入$10K案例分享",
                        desc: "一人公司如何靠AI工具变现，完整复盘",
                        url: "https://twitter.com"
                    },
                    {
                        title: "产品思维：从0到1方法论",
                        desc: "大厂产品经理转型独立开发者的经验",
                        url: "https://mp.weixin.qq.com"
                    }
                ]
            }
        ]
    },
    "2026-02-15": {
        date: "2026年2月15日",
        updateTime: "2026-02-15 08:00",
        categories: [
            {
                id: "ai",
                name: "AI科技动态",
                icon: "🤖",
                items: [
                    {
                        title: "Google Gemini多模态更新",
                        desc: "直接挑战GPT-4V，图像理解能力增强",
                        url: "https://blog.google"
                    }
                ]
            },
            {
                id: "ecommerce",
                name: "跨境电商",
                icon: "🛒",
                items: [
                    {
                        title: "Shein供应链优化新策略",
                        desc: "快时尚跨境电商的供应链创新",
                        url: "https://shein.com"
                    }
                ]
            },
            {
                id: "product",
                name: "产品/创业",
                icon: "💡",
                items: [
                    {
                        title: "AI SaaS创业机会分析",
                        desc: "2025年最有潜力的AI创业方向",
                        url: "https://producthunt.com"
                    }
                ]
            }
        ]
    }
};

// 获取可用日期列表（最近7天）
function getAvailableDates() {
    return Object.keys(briefData).sort().reverse();
}

// 渲染日报内容
function renderBrief(date) {
    const data = briefData[date];
    if (!data) {
        document.getElementById('briefContent').innerHTML = '<div class="loading"><p>该日期暂无数据</p></div>';
        return;
    }

    document.getElementById('currentDate').textContent = data.date;
    document.getElementById('updateTime').textContent = data.updateTime;

    const html = data.categories.map(cat => {
        const itemsHtml = cat.items.map(item => {
            return '<article class="news-item">' +
                '<h3 class="news-title">' + item.title + '</h3>' +
                '<p class="news-desc">' + item.desc + '</p>' +
                '<a href="' + item.url + '" target="_blank" rel="noopener" class="news-link">阅读原文</a>' +
            '</article>';
        }).join('');
        
        return '<section class="category-section category-' + cat.id + '">' +
            '<div class="category-header">' +
                '<span class="category-icon">' + cat.icon + '</span>' +
                '<h2 class="category-title">' + cat.name + '</h2>' +
            '</div>' +
            '<div class="news-list">' + itemsHtml + '</div>' +
        '</section>';
    }).join('');

    document.getElementById('briefContent').innerHTML = html;
}

// 日期导航
let currentDateIndex = 0;
const dates = getAvailableDates();

document.getElementById('prevDate').addEventListener('click', function() {
    if (currentDateIndex < dates.length - 1) {
        currentDateIndex++;
        renderBrief(dates[currentDateIndex]);
        updateNavButtons();
    }
});

document.getElementById('nextDate').addEventListener('click', function() {
    if (currentDateIndex > 0) {
        currentDateIndex--;
        renderBrief(dates[currentDateIndex]);
        updateNavButtons();
    }
});

function updateNavButtons() {
    document.getElementById('prevDate').disabled = currentDateIndex >= dates.length - 1;
    document.getElementById('nextDate').disabled = currentDateIndex <= 0;
}

// 初始化
renderBrief(dates[0]);
updateNavButtons();
