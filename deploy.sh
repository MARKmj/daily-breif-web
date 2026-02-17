#!/bin/bash

# ============================================
# 每日日报网站 - 一键部署脚本
# ============================================

echo "🚀 Daily Brief 自动部署脚本"
echo "============================"

PROJECT_DIR="/Users/macnas/clawd/projects/daily-brief-web"
cd "$PROJECT_DIR"

# 颜色输出
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# 检查必要的命令
command -v git >/dev/null 2>&1 || { echo -e "${RED}❌ 需要安装 git${NC}"; exit 1; }

# 询问 GitHub 用户名
echo -e "${BLUE}📋 配置信息${NC}"
read -p "请输入你的 GitHub 用户名: " GITHUB_USER

if [ -z "$GITHUB_USER" ]; then
    echo -e "${RED}❌ GitHub 用户名不能为空${NC}"
    exit 1
fi

# 询问是否已有仓库
read -p "是否已在 GitHub 创建仓库? (y/n): " HAS_REPO

if [ "$HAS_REPO" = "n" ] || [ "$HAS_REPO" = "N" ]; then
    echo -e "${YELLOW}⚠️ 请先手动在 GitHub 创建仓库:${NC}"
    echo -e "   1. 访问 https://github.com/new"
    echo -e "   2. 仓库名填写: ${GREEN}daily-brief-web${NC}"
    echo -e "   3. 选择 ${GREEN}Public${NC} 或 ${GREEN}Private${NC}"
    echo -e "   4. 点击 ${GREEN}Create repository${NC}"
    echo ""
    read -p "创建完成后按回车继续..."
fi

REPO_NAME="daily-brief-web"
REPO_URL="https://github.com/${GITHUB_USER}/${REPO_NAME}.git"

echo -e "${BLUE}📦 准备推送到: ${REPO_URL}${NC}"

# 配置 Git（如果不存在）
if ! git config --global user.email >/dev/null 2>&1; then
    git config --global user.email "deploy@dailybrief.com"
    git config --global user.name "Daily Brief Deploy"
fi

# 添加远程仓库
git remote remove origin 2>/dev/null
git remote add origin "$REPO_URL"

# 推送到 GitHub
echo -e "${BLUE}⬆️  推送到 GitHub...${NC}"
git branch -M main

if git push -u origin main; then
    echo -e "${GREEN}✅ 代码已推送到 GitHub!${NC}"
else
    echo -e "${RED}❌ 推送失败，请检查:${NC}"
    echo -e "   - GitHub 仓库是否已创建"
    echo -e "   - 是否有权限推送 (可能需要配置 SSH Key 或输入密码)"
    exit 1
fi

echo ""
echo -e "${GREEN}🎉 GitHub 部署完成!${NC}"
echo ""
echo -e "${BLUE}📱 下一步 - Vercel 部署:${NC}"
echo ""
echo -e "方式1 - 网页部署 (推荐):"
echo -e "   1. 访问 ${GREEN}https://vercel.com/new${NC}"
echo -e "   2. 导入 GitHub 仓库 ${GREEN}${GITHUB_USER}/${REPO_NAME}${NC}"
echo -e "   3. 点击 Deploy，等待完成"
echo ""
echo -e "方式2 - 命令行部署:"
echo -e "   1. 安装 Vercel CLI: ${GREEN}npm i -g vercel${NC}"
echo -e "   2. 进入项目目录: ${GREEN}cd ${PROJECT_DIR}${NC}"
echo -e "   3. 运行: ${GREEN}vercel --prod${NC}"
echo ""
echo -e "${YELLOW}💡 提示: 首次使用 Vercel 需要登录 (可用 GitHub 账号)${NC}"
echo ""

# 生成项目信息文件
cat > DEPLOY_INFO.txt << EOF
项目: Daily Brief Web
GitHub: ${REPO_URL}
本地路径: ${PROJECT_DIR}

Vercel 部署步骤:
1. 访问 https://vercel.com/new
2. 导入仓库: ${GITHUB_USER}/${REPO_NAME}
3. 点击 Deploy

部署完成后会获得类似 xxx.vercel.app 的域名
EOF

echo -e "${BLUE}📄 部署信息已保存到: ${PROJECT_DIR}/DEPLOY_INFO.txt${NC}"
