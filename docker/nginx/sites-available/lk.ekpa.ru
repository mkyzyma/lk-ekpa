server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;

    server_name lk.ekpa.ru www.lk.ekpa.ru;

    ssl_certificate /etc/ssl/lk.ekpa.crt;
    ssl_certificate_key /etc/ssl/lk.ekpa.key;
    include snippets/ssl-params.conf;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-XSS-Protection "1; mode=block";
    add_header X-Content-Type-Options "nosniff";

    index index.html;

    charset utf-8;
    location / {
        root /var/www/lk.ekpa.ru/dist/spa;
        try_files $uri $uri/ /index.html;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }
    
    access_log off;
    error_log  /var/log/nginx/lk.ekpa.ru-error.log error;
}
