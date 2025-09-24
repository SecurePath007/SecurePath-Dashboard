# Use Node.js LTS
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files first (better for caching)
COPY package.json ./
COPY package-lock.json* ./

# Install dependencies (force install react-scripts if missing)
RUN npm install --legacy-peer-deps && \
    npm install react-scripts@5.0.1 -g

# Copy the rest of the app
COPY . .

# Expose React port
EXPOSE 3000

# Start React app
CMD ["npm", "start"]