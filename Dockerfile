From node
WORKDIR my-portfolio
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000