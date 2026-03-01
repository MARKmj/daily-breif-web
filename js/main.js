// 日报数据
const briefData = {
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
    },
    "2026-02-24": {
        date: "2026年2月24日",
        updateTime: "2026-02-24 08:05",
        categories: [
            {
                id: "ai",
                name: "AI科技动态",
                icon: "🤖",
                items: [
                    {
                        title: "Claude 3.7 Sonnet发布",
                        desc: "Anthropic发布Claude 3.7 Sonnet，采用混合推理模式，支持标准模式（快速响应）和扩展模式（深度思考）。在数学、物理、指令遵循和编码任务上表现突出。",
                        url: "https://www.anthropic.com/news/claude-3-7-sonnet"
                    },
                    {
                        title: "OpenAI GPT-4.5即将发布",
                        desc: "Sam Altman确认GPT-4.5将在数周内发布，o3模型也将随后推出。公司更注重提升模型推理能力和降低使用成本。",
                        url: "https://openai.com/blog"
                    },
                    {
                        title: "Google Gemini 2.0 Pro开放",
                        desc: "Google向所有用户开放Gemini 2.0 Pro Experimental模型，新增canvas功能支持代码协作和文档编辑。",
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
                        title: "TikTok Shop美区佣金调整",
                        desc: "TikTok Shop美国站自3月1日起调整佣金结构，美妆类目佣金从8%降至6%，鼓励更多卖家入驻。",
                        url: "https://seller-us.tiktok.com/"
                    },
                    {
                        title: "亚马逊推出AI Listing工具",
                        desc: "亚马逊发布新的AI工具，可自动生成产品标题、描述和关键词，支持多语言翻译，帮助卖家提升Listing质量。",
                        url: "https://sellercentral.amazon.com/"
                    },
                    {
                        title: "Temu半托管模式扩展",
                        desc: "Temu半托管模式扩展至欧洲5国，卖家可自主选择物流，平台负责流量和客服，降低运营门槛。",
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
                        title: "独立开发者月入$50K案例",
                        desc: "开发者Pieter Levels分享最新收入数据，PhotoAI月收入突破$50K，验证了AI工具垂直赛道的盈利潜力。",
                        url: "https://twitter.com/levelsio"
                    },
                    {
                        title: "AI Agents创业指南发布",
                        desc: "a16z发布AI Agents创业指南，预测2025年将是Agent落地元年，建议创业者关注垂直场景和企业服务。",
                        url: "https://a16z.com/ai-agents/"
                    },
                    {
                        title: "Cursor使用量增长300%",
                        desc: "AI代码编辑器Cursor发布年度数据，DAU增长300%，成为独立开发者和初创公司的首选开发工具。",
                        url: "https://cursor.com/blog"
                    }
                ]
            }
        ]
    },
    "2026-02-22": {
        date: "2026年2月22日",
        updateTime: "2026-02-22 08:05",
        categories: [
            {
                id: "ai",
                name: "AI科技动态",
                icon: "🤖",
                items: [
                    {
                        title: "OpenAI发布新一代Agent框架",
                        desc: "支持多步骤任务执行，可自主浏览网页、操作软件，AI Agent进入实用化阶段",
                        url: "https://openai.com/blog"
                    },
                    {
                        title: "Claude 4系列即将发布",
                        desc: "Anthropic预告下一代模型，推理能力和代码生成将有质的飞跃",
                        url: "https://www.anthropic.com/news"
                    },
                    {
                        title: "国内大模型价格战持续",
                        desc: "字节、百度、阿里纷纷下调API价格，AI应用开发成本大幅降低",
                        url: "https://www.36kr.com/"
                    },
                    {
                        title: "AI编程工具市场格局变化",
                        desc: "Cursor、Windsurf、GitHub Copilot三强争霸，开发者效率工具迎来新一轮洗牌",
                        url: "https://www.infoq.cn/"
                    }
                ]
            },
            {
                id: "ecommerce",
                name: "跨境电商",
                icon: "🛒",
                items: [
                    {
                        title: "TikTok Shop美区政策收紧",
                        desc: "新入驻商家审核趋严，合规运营成为跨境卖家首要任务",
                        url: "https://seller.tiktokglobalshop.com/"
                    },
                    {
                        title: "亚马逊春季大促即将开启",
                        desc: "3月大促活动报名已启动，选品和库存准备需提前规划",
                        url: "https://sellercentral.amazon.com/"
                    },
                    {
                        title: "Temu半托管模式扩展",
                        desc: "欧洲多国开放半托管入驻，物流时效成为核心竞争力",
                        url: "https://www.temu.com/"
                    },
                    {
                        title: "独立站SEO策略更新",
                        desc: "Google算法调整影响排名，内容质量和用户体验成关键",
                        url: "https://developers.google.com/"
                    }
                ]
            },
            {
                id: "product",
                name: "产品/创业",
                icon: "💡",
                items: [
                    {
                        title: "AI工具出海新趋势",
                        desc: "垂直领域小工具更易变现，订阅模式仍是主流盈利方式",
                        url: "https://www.producthunt.com/"
                    },
                    {
                        title: "一人公司创业指南2026",
                        desc: "AI赋能下的超级个体，如何用最小团队实现最大产出",
                        url: "https://www.indiehackers.com/"
                    },
                    {
                        title: "SaaS产品冷启动方法论",
                        desc: "从0到1000用户的实战路径，内容营销和社区运营双轮驱动",
                        url: "https://www.woshipm.com/"
                    },
                    {
                        title: "产品经理AI技能升级",
                        desc: "Prompt工程、AI原型设计、数据驱动决策成为必备能力",
                        url: "https://zhuanlan.zhihu.com/"
                    }
                ]
            }
        ]
    },
    "2026-02-21": {
        date: "2026年2月21日",
        updateTime: "2026-02-21 08:05",
        categories: [
            {
                id: "ai",
                name: "AI科技动态",
                icon: "🤖",
                items: [
                    {
                        title: "谷歌Gemini 3.1 Pro新王登场",
                        desc: "一口气手搓Win11操作系统，造出模拟城市app，SVG效果绝了，性能暴增价格不变",
                        url: "https://36kr.com/p/3691070216449923"
                    },
                    {
                        title: "李飞飞再融70亿，估值350亿",
                        desc: "AI教母李飞飞创办的World Labs再获巨额融资，空间智能方向持续受资本追捧",
                        url: "https://36kr.com/p/3691301752909444"
                    },
                    {
                        title: "春晚「带货」新物种：具身机器人何以被疯抢",
                        desc: "春晚机器人爆火出圈，中国智造的「机器人叙事」引发产业热议",
                        url: "https://36kr.com/p/3691402458918533"
                    },
                    {
                        title: "谷歌三巨头同台：未来5年，AI最大变量是什么？",
                        desc: "三位谷歌核心人物首次同台，谈的不是技术本身，而是技术之外：现实世界，真的跟得上吗？",
                        url: "https://36kr.com/p/3690927187898886"
                    },
                    {
                        title: "Anthropic新模型杀疯了：性能持平价格大降80%",
                        desc: "Sonnet 4.6发布，是时候该给模型重新定价了",
                        url: "https://36kr.com/p/3688350823100935"
                    }
                ]
            },
            {
                id: "ecommerce",
                name: "跨境电商",
                icon: "🛒",
                items: [
                    {
                        title: "一年流入9800名百万富翁：迪拜凭什么？",
                        desc: "迪拜成为中国企业出海的重要据点，「迪拜商业论坛·中国」5月亮相深圳",
                        url: "https://36kr.com/p/3691193299365768"
                    },
                    {
                        title: "港交所主席：排队等候上市的还有488家",
                        desc: "2026年以来香港已有24只IPO上市，集资额突破870亿港元，市场活跃度创新高",
                        url: "https://36kr.com/newsflashes"
                    }
                ]
            },
            {
                id: "product",
                name: "产品/创业",
                icon: "💡",
                items: [
                    {
                        title: "我在河南用AI鉴定玉石，8个月收入上百万",
                        desc: "「老师傅」把持的行业，迎面撞上AI新浪潮，传统行业+AI的变现新路径",
                        url: "https://36kr.com/p/3691009007071112"
                    },
                    {
                        title: "2026最火「搞钱」赛道，单量激增400％",
                        desc: "新玩家搅动万亿市场，年入数百万的创业机会涌现",
                        url: "https://36kr.com/p/3690946157178752"
                    },
                    {
                        title: "豆包千问疯狂撒钱，月之暗面疯狂搞钱",
                        desc: "月之暗面估值超100亿美金的新一轮融资已收到多家机构意向，包括欧洲背景的海外基金",
                        url: "https://36kr.com/p/3688162369908611"
                    },
                    {
                        title: "大厂AI下沉：中老年玩得比年轻人还溜",
                        desc: "从拜年视频到副业搞钱，中老年群体正在成为AI应用的新增量市场",
                        url: "https://36kr.com/p/3688057493008005"
                    }
                ]
            }
        ]
    },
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
