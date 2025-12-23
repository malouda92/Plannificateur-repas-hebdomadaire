# ====== Stage 1 : Build Angular ======
FROM node:20-alpine AS build

# Copier le projet
COPY . .

# ====== Stage 2 : NGINX ======
FROM nginx:1.25-alpine

# Supprimer la config par défaut
RUN rm /etc/nginx/conf.d/default.conf

# Copier notre configuration nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copier l'app vers nginx
COPY . /usr/share/nginx/html

EXPOSE 8088

CMD ["nginx", "-g", "daemon off;"]
