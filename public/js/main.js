// 日报数据
const briefData = {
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
