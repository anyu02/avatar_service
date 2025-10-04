from ubuntu:jammy

RUN apt-get update && \
  apt-get install -y && \
  git \
  curl \
  wget \
  build-essential && \
  curl -fsSL https://deb.nodesource.com/setup_lts.x | bash - && \
  apt-get install -y nodejs && \
  npm install -g npm nodemon pm2 
  
WORKDIR /home/app
COPY package*.json ./
RUN npm install

COPY . .
ENV NODE_ENV=production

CMD ["sh", "-c", "pm2 start index.js"]