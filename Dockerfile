# 使用 Node 20
FROM node:20

# 安装git
RUN apk update && apk add git

# 设置容器工作目录
WORKDIR /app

# 克隆GitHub仓库
RUN git clone https://github.com/dfsk64/tianji-data-pilot-ai.git .

# 安装依赖+打包
RUN npm install && npm run build

# 删除源码、开发依赖（减小镜像体积）
RUN rm -rf node_modules && npm ci --only=production

# 对外暴露 Nest 默认端口
EXPOSE 3000

# 启动项目
CMD ["node", "dist/main.js"]