server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;

    server_name owa.lk.ekpa.ru www.owa.lk.ekpa.ru;

    ssl_certificate /etc/ssl/lk.ekpa.crt;
    ssl_certificate_key /etc/ssl/lk.ekpa.key;
    include snippets/ssl-params.conf;

    access_log /var/log/nginx/owa.lk.ekpa.ru-access.log;
    error_log /var/log/nginx/owa.lk.ekpa.ru-error.log error;

    location / {
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-NginX-Proxy true;
        proxy_pass https://localhost:3000/;
        proxy_ssl_session_reuse off;
        proxy_set_header Host $http_host;
        proxy_cache_bypass $http_upgrade;
        proxy_redirect off;
    }
}

