
FROM node:18-alpine

WORKDIR /app

RUN yarn global add @nestjs/cli
COPY package.json yarn.lock ./

RUN yarn

COPY . ./

RUN apk update && apk add ca-certificates && rm -rf /var/cache/apk/* \
  mkdir /usr/local/share/ca-certificates/russian_trusted

COPY ./docker/mincifra/russian_trusted_root_ca_pem.crt /usr/local/share/ca-certificates/russian_trusted
COPY ./docker/mincifra/russian_trusted_sub_ca_pem.crt /usr/local/share/ca-certificates/russian_trusted
COPY ./docker/mincifra/Cert_CA.pem /usr/local/share/ca-certificates
RUN update-ca-certificates

RUN wget -qS --spider https://www.sberbank.ru

EXPOSE 3000

CMD [ "yarn", "start" ]
