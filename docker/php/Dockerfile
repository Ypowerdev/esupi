FROM php:8.4-fpm

# Application environment
WORKDIR /var/www

## Install system packages for PHP extensions
COPY --from=mlocati/php-extension-installer /usr/bin/install-php-extensions /usr/local/bin/

RUN install-php-extensions \
    @composer \
    imagick \
    gd \
    pdo_mysql \
    pdo_pgsql \
    zip \
    bcmath \
    mbstring \
    exif \
    dom \
    iconv \
    intl \
    soap \
    memcached \
    redis \
    xdebug
#    curl \
#    opcache \
#    mongodb \
#    amqp \
#    pdo_pgsql \
#    gmagick \
#    json