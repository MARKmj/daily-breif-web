// 日报数据
const briefData = {
    "2026-03-04": {
        date: "2026年3月4日",
        updateTime: "2026-03-04 08:05",
        categories: [
            {
                id: "ai",
                name: "AI科技动态",
                icon: "🤖",
                items: [
                    {
                        title: "OpenAI GPT-4.5全面开放：情商与创意双升级",
                        desc: "GPT-4.5正式向所有ChatGPT Plus用户开放，在情感理解、创意写作和日常对话方面表现更自然，幻觉率降低40%。",
                        url: "https://openai.com/"
                    },
                    {
                        title: "Claude 4系列开发者预览版泄露",
                        desc: "Anthropic Claude 4内测信息流出，多模态理解和推理能力大幅提升，代码生成准确率达新高，预计3月中旬正式发布。",
                        url: "https://www.anthropic.com/"
                    },
                    {
                        title: "DeepSeek开源周收官：5大核心组件全部开源",
                        desc: "DeepSeek开源周圆满结束，FlashMLA、DeepEP、DeepGEMM、3FS、Smallpond五大核心库全部开源，大模型推理成本有望降低70%。",
                        url: "https://www.deepseek.com/"
                    }
                ]
            },
            {
                id: "ecommerce",
                name: "跨境电商",
                icon: "🛒",
                items: [
                    {
                        title: "TikTok Shop德国站正式上线：欧洲市场新蓝海",
                        desc: "TikTok Shop德国站3月初正式开放入驻，欧盟最大电商市场迎来中国卖家，首批入驻享受90天免佣金+专属流量扶持。",
                        url: "https://seller.tiktokglobalshop.com/"
                    },
                    {
                        title: "亚马逊3月FBA费用新政落地：轻小商品受益",
                        desc: "亚马逊美国站新版FBA费用今日起全面执行，轻小商品配送费平均降低15%，服装类目退货处理费大幅下调。",
                        url: "https://sellercentral.amazon.com/"
                    },
                    {
                        title: "Temu日本站半托管订单突破200万",
                        desc: "Temu日本站半托管模式上线一个月订单量突破200万单，本地发货时效2-3天成核心竞争力，跨境卖家涌入日本市场。",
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
                        title: "Manus AI一码难求：通用Agent引爆创投圈",
                        desc: "Monica团队发布的Manus AI邀请码在二手平台被炒至数万元，可独立完成复杂任务的通用Agent成为2026年最热门的AI应用方向。",
                        url: "https://manus.im/"
                    },
                    {
                        title: "AI编程赛道白热化：Windsurf用户破千万",
                        desc: "Codeium旗下Windsurf月活用户突破1000万，成为增速最快的AI编程工具，与Cursor、GitHub Copilot形成三强格局。",
                        url: "https://codeium.com/windsurf"
                    },
                    {
                        title: "小红书AI矩阵玩法迭代：单账号月入5万成常态",
                        desc: "AI数字人+内容工厂+投放自动化的矩阵打法日趋成熟，头部玩家单人运营50个账号，月引流私域超3万，变现效率持续攀升。",
                        url: "https://www.xiaohongshu.com/"
                    }
                ]
            }
        ]
    },
    "2026-03-01": {
        date: "2026年3月1日",
        updateTime: "2026-03-01 08:05",
        categories: [
            {
                id: "ai",
                name: "AI科技动态",
                icon: "🤖",
                items: [
                    {
                        title: "OpenAI发布GPT-4.5：情商最高的AI模型",
                        desc: "OpenAI推出GPT-4.5研究预览版，拥有更强的情感理解和创造性写作能力，在创意写作和日常对话方面表现更自然。",
                        url: "https://openai.com/"
                    },
                    {
                        title: "Anthropic计划推出Claude 4系列",
                        desc: "Anthropic预告下一代Claude 4模型，推理能力和代码生成将有质的飞跃，预计3月中下旬发布预览版。",
                        url: "https://www.anthropic.com/"
                    },
                    {
                        title: "DeepSeek开源周持续发布核心组件",
                        desc: "DeepSeek宣布连续5天开源重磅项目，FlashMLA、DeepEP等推理优化库已发布，大幅降低大模型部署成本。",
                        url: "https://www.deepseek.com/"
                    }
                ]
            },
            {
                id: "ecommerce",
                name: "跨境电商",
                icon: "🛒",
                items: [
                    {
                        title: "亚马逊3月FBA新费率正式生效",
                        desc: "亚马逊美国站新版FBA配送费今日起执行，轻小商品配送费平均降低15%，大件商品仓储费有所上调。",
                        url: "https://sellercentral.amazon.com/"
                    },
                    {
                        title: "TikTok Shop美区开放更多跨境直邮名额",
                        desc: "TikTok Shop美区进一步放宽跨境直邮入驻限制，新入驻卖家可享受90天佣金减免+官方流量扶持。",
                        url: "https://seller.tiktokglobalshop.com/"
                    },
                    {
                        title: "Temu日本站半托管订单量破百万",
                        desc: "Temu日本站半托管模式上线两周订单量突破100万单，本地发货时效2-3天成核心竞争力。",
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
                        title: "AI编程工具Windsurf估值超20亿美元",
                        desc: "Codeium旗下Windsurf完成新一轮融资，估值突破20亿美元，AI编程赛道竞争进入白热化阶段。",
                        url: "https://codeium.com/windsurf"
                    },
                    {
                        title: "独立开发者月入$100K方法论走红",
                        desc: "开发者分享AI工具出海经验：垂直场景+付费墙前置+SEO流量，月收入突破10万美元。",
                        url: "https://www.indiehackers.com/"
                    },
                    {
                        title: "小红书AI博主矩阵玩法升级",
                        desc: "一人运营100个AI数字人账号，通过内容工厂+投放自动化，月引流私域超2万，新型流量打法成熟。",
                        url: "https://www.xiaohongshu.com/"
                    }
                ]
            }
        ]
    },
    "2026-02-28": {
        date: "2026年2月28日",
        updateTime: "2026-02-28 08:05",
        categories: [
            {
                id: "ai",
                name: "AI科技动态",
                icon: "🤖",
                items: [
                    {
                        title: "Claude 3.7全面开放：编程能力再升级",
                        desc: "Anthropic正式开放Claude 3.7 Sonnet，在复杂代码重构、多文件协作和debug能力上显著优于前代，开发者反馈代码生成准确率提升35%。",
                        url: "https://www.anthropic.com/"
                    },
                    {
                        title: "OpenAI发布Operator：浏览器Agent正式上线",
                        desc: "OpenAI推出Operator浏览器Agent，可独立完成购物、订餐、表单填写等任务，标志着AI从聊天工具向行动代理的关键转变。",
                        url: "https://openai.com/"
                    },
                    {
                        title: "Google Gemini 2.0 Pro向个人用户开放",
                        desc: "Gemini 2.0 Pro版本正式面向个人用户开放，支持200万token上下文，长文档分析和视频理解能力大幅提升。",
                        url: "https://gemini.google.com/"
                    }
                ]
            },
            {
                id: "ecommerce",
                name: "跨境电商",
                icon: "🛒",
                items: [
                    {
                        title: "Temu启动半托管模式：物流时效大幅提升",
                        desc: "Temu正式上线半托管业务，卖家可使用本地仓发货，配送时效从7-10天缩短至2-3天，用户转化率预计提升40%。",
                        url: "https://www.temu.com/"
                    },
                    {
                        title: "亚马逊FBA费用调整：轻小商品迎利好",
                        desc: "亚马逊宣布3月起调整FBA配送费用，轻小商品配送费平均降低15%，低价商品卖家成本压力减轻。",
                        url: "https://sellercentral.amazon.com/"
                    },
                    {
                        title: "TikTok Shop英区开放全托管模式",
                        desc: "TikTok Shop英国站开放全托管入驻，平台负责运营和物流，商家只需供货，降低跨境运营门槛。",
                        url: "https://seller.tiktokglobalshop.com/"
                    }
                ]
            },
            {
                id: "product",
                name: "产品/创业",
                icon: "💡",
                items: [
                    {
                        title: "Cursor估值破10亿：AI编程工具赛道升温",
                        desc: "Cursor宣布完成新一轮融资，估值突破10亿美元，AI辅助编程工具成为2026年最热门的创业赛道之一。",
                        url: "https://cursor.com/"
                    },
                    {
                        title: "独立开发者月入$50K案例走红推特",
                        desc: "一位独立开发者分享其AI写作工具月收入突破5万美元的经历，产品仅有3个核心功能却精准解决用户痛点。",
                        url: "https://twitter.com/"
                    },
                    {
                        title: "Notion AI发布Workflow功能：自动化办公新范式",
                        desc: "Notion推出AI Workflow功能，用户可通过自然语言创建自动化流程，进一步模糊文档与应用的边界。",
                        url: "https://notion.so/"
                    }
                ]
            }
        ]
    },
    "2026-02-27": {
        date: "2026年2月27日",
        updateTime: "2026-02-27 08:05",
        categories: [
            {
                id: "ai",
                name: "AI科技动态",
                icon: "🤖",
                items: [
                    {
                        title: "OpenAI发布GPT-4.5：情商最高的AI模型",
                        desc: "OpenAI推出GPT-4.5研究预览版，拥有更强的情感理解和创造性写作能力，在创意写作和日常对话方面表现更自然。",
                        url: "https://openai.com/"
                    },
                    {
                        title: "DeepSeek开源周：连续5天重磅发布",
                        desc: "DeepSeek宣布开源周，将陆续开源FlashMLA、DeepEP、DeepGEMM等核心库，降低大模型推理成本。",
                        url: "https://www.deepseek.com/"
                    },
                    {
                        title: "苹果确认WWDC 2026：AI全家桶将亮相",
                        desc: "苹果宣布WWDC 2026将于6月举行，Siri大升级、端侧AI能力增强、AI应用生态将全面开放。",
                        url: "https://developer.apple.com/wwdc26/"
                    }
                ]
            },
            {
                id: "ecommerce",
                name: "跨境电商",
                icon: "🛒",
                items: [
                    {
                        title: "TikTok Shop美国站开放跨境直邮",
                        desc: "TikTok Shop美区进一步开放跨境直邮权限，更多中国卖家可直接入驻，抢占美国社交电商红利。",
                        url: "https://seller.tiktokglobalshop.com/"
                    },
                    {
                        title: "SHEIN半托管模式扩至欧洲五国",
                        desc: "SHEIN半托管业务扩展至德国、法国、意大利、西班牙、英国，欧洲本土化运营加速。",
                        url: "https://www.shein.com/"
                    },
                    {
                        title: "阿里国际站AI翻译覆盖40种语言",
                        desc: "阿里国际站升级AI翻译能力，支持40种语言实时翻译，小语种市场开拓门槛大幅降低。",
                        url: "https://www.alibaba.com/"
                    }
                ]
            },
            {
                id: "product",
                name: "产品/创业",
                icon: "💡",
                items: [
                    {
                        title: "Manus AI：全球首款通用Agent引爆行业",
                        desc: "Monica团队发布Manus AI，可独立完成简历筛选、股票分析、旅行规划等复杂任务，邀请码一码难求。",
                        url: "https://manus.im/"
                    },
                    {
                        title: "Claude 3.7 Sonnet代码能力全面评测",
                        desc: "实测显示Claude 3.7在复杂项目理解和多文件重构上超越Cursor，AI编程工具格局或将重塑。",
                        url: "https://www.anthropic.com/"
                    },
                    {
                        title: "AI创业新趋势：垂直Agent赛道崛起",
                        desc: "从通用大模型转向垂直领域Agent成为新共识，法律、医疗、财税等专业化Agent迎来爆发期。",
                        url: "https://www.ycombinator.com/"
                    }
                ]
            }
        ]
    },
    "2026-02-26": {
        date: "2026年2月26日",
        updateTime: "2026-02-26 15:04",
        categories: [
            {
                id: "ai",
                name: "AI科技动态",
                icon: "🤖",
                items: [
                    {
                        title: "Grok 3正式发布：马斯克称地球上最聪明AI",
                        desc: "xAI发布Grok 3大模型，采用10万块H100训练，数学推理、科学逻辑和代码生成能力均达到业界领先水平，深度搜索功能可对互联网和X平台实时分析。",
                        url: "https://x.ai/blog/grok-3"
                    },
                    {
                        title: "百度文心大模型4.5将于3月发布",
                        desc: "百度宣布文心大模型4.5系列将于3月正式发布，原生多模态能力升级，深度思考能力增强，API价格有望进一步下调。",
                        url: "https://ai.baidu.com/"
                    },
                    {
                        title: "Figure AI发布Helix人形机器人大脑",
                        desc: "机器人公司Figure发布Helix模型，可实现人形机器人的实时感知与动作控制，家庭服务机器人时代加速到来。",
                        url: "https://www.figure.ai/"
                    }
                ]
            },
            {
                id: "ecommerce",
                name: "跨境电商",
                icon: "🛒",
                items: [
                    {
                        title: "TikTok Shop欧洲扩张加速：德国站筹备中",
                        desc: "继英国POP开放后，TikTok Shop德国站正在筹备，预计Q2上线，欧盟跨境卖家迎来新增长机会。",
                        url: "https://seller.tiktokglobalshop.com/"
                    },
                    {
                        title: "亚马逊推出AI采购助手",
                        desc: "Amazon Business发布AI采购助手，可自动比价、生成采购建议，B2B跨境采购效率将大幅提升。",
                        url: "https://sellercentral.amazon.com/"
                    },
                    {
                        title: "Temu日本站半托管模式上线",
                        desc: "Temu日本站开放半托管入驻，本地发货时效2-3天，日本消费者服务体验升级，跨境卖家新蓝海。",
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
                        title: "AI编程工具Windsurf ARPU创新高",
                        desc: "Codeium旗下Windsurf月活突破500万，单用户平均收入超过Cursor，AI编程赛道竞争白热化。",
                        url: "https://codeium.com/windsurf"
                    },
                    {
                        title: "独立开发者API产品月入$80K方法论",
                        desc: "开发者分享API即服务模式的成功经验：垂直场景+开发者友好的文档+合理的定价策略。",
                        url: "https://www.indiehackers.com/"
                    },
                    {
                        title: "小红书AI博主矩阵玩法揭秘",
                        desc: "一人运营50个AI数字人账号，月引流私域过万，AI内容生产+精准投放的新流量打法。",
                        url: "https://www.xiaohongshu.com/"
                    }
                ]
            }
        ]
    },
    "2026-02-25": {
        date: "2026年2月25日",
        updateTime: "2026-02-25 08:00",
        categories: [
            {
                id: "ai",
                name: "AI科技动态",
                icon: "🤖",
                items: [
                    {
                        title: "DeepSeek-R1-Distill性能评测出炉",
                        desc: "DeepSeek发布的R1蒸馏小模型在数学推理和代码能力上超越同尺寸竞品，32B版本媲美GPT-4o，引发行业对模型压缩技术的关注。",
                        url: "https://www.deepseek.com/"
                    },
                    {
                        title: "月之暗面估值超100亿美金",
                        desc: "Kimi母公司月之暗面完成新一轮融资，估值突破100亿美金，欧洲背景海外基金参与投资，国产大模型三强格局初显。",
                        url: "https://36kr.com/p/3688162369908611"
                    },
                    {
                        title: "谷歌Gemini 2.5 Pro提前曝光",
                        desc: "Google下一代模型Gemini 2.5 Pro内测信息流出，多模态能力大幅提升，代码和推理能力或超越Claude 3.7 Sonnet。",
                        url: "https://blog.google/products/gemini/"
                    }
                ]
            },
            {
                id: "ecommerce",
                name: "跨境电商",
                icon: "🛒",
                items: [
                    {
                        title: "TikTok Shop英国跨境POP正式开放",
                        desc: "TikTok Shop英区跨境自运营(POP)今日正式开放入驻，新商可享受90天佣金减免+流量扶持，抢占欧洲市场先机。",
                        url: "https://seller.tiktokglobalshop.com/"
                    },
                    {
                        title: "亚马逊美国站FBA费用再调整",
                        desc: "3月起亚马逊美国站执行新版FBA费用，大件商品配送费下调，但仓储利用率附加费门槛提高，卖家需重新核算成本。",
                        url: "https://sellercentral.amazon.com/"
                    },
                    {
                        title: "Temu欧盟半托管扩展至7国",
                        desc: "Temu半托管模式新增意大利、西班牙站点，欧洲市场总数达7国，本地发货时效缩短至3-5天，提升买家体验。",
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
                        title: "独立开发者月入$60K方法论更新",
                        desc: "开发者Pieter Levels公布最新收入数据，PhotoAI月收突破$60K，验证了'小工具+垂直赛道'模式的持续盈利能力。",
                        url: "https://twitter.com/levelsio"
                    },
                    {
                        title: "AI Agent落地元年：ToB先行",
                        desc: "a16z最新报告指出，2025年AI Agent在企业服务领域率先落地，客服、HR、销售自动化成为三大热门方向。",
                        url: "https://a16z.com/ai-agents/"
                    },
                    {
                        title: "中国AI下沉市场：银发经济新机会",
                        desc: "豆包、文心一言等国产AI在中老年用户中渗透率快速提升，拜年视频、健康管理、副业培训成三大使用场景。",
                        url: "https://36kr.com/p/3688057493008005"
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
