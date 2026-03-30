# 1. Use an official base image
FROM node:20-alpine

# 2. Set the working directory inside the container
WORKDIR /app

# 3. Copy dependency files and install
COPY package*.json ./
RUN npm install

# 4. Copy the rest of your app's code
COPY . .

# 5. Expose the port your app runs on
EXPOSE 3000

# 6. Command to run the app
CMD ["npm", "start"]