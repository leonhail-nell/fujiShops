# PHP-FPM image for fujiShops API — Laravel 11 needs PHP 8.3+.
FROM php:8.3-fpm-bookworm

ARG WWWUSER=1000
ARG WWWGROUP=1000

ENV DEBIAN_FRONTEND=noninteractive
ENV TZ=UTC

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        git curl unzip ca-certificates \
        libpng-dev libonig-dev libxml2-dev libzip-dev libicu-dev \
        libcurl4-openssl-dev libssl-dev pkg-config \
    && docker-php-ext-install -j$(nproc) \
        pdo_mysql mbstring exif pcntl bcmath gd zip intl \
    && pecl install redis && docker-php-ext-enable redis \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Composer
COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer

# Match host UID/GID so volume-mounted files stay editable
RUN groupmod -g ${WWWGROUP} www-data \
    && usermod -u ${WWWUSER} -g ${WWWGROUP} www-data

WORKDIR /var/www/html

USER www-data
EXPOSE 9000
CMD ["php-fpm"]
