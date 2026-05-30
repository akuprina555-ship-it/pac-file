function FindProxyForURL(url, host) {
    // Список доменов, которые идут напрямую
    if (shExpMatch(host, "*.ru") || 
        shExpMatch(host, "*.su") || 
        shExpMatch(host, "*.рф") ||
        shExpMatch(host, "*.yandex.ru") ||
        shExpMatch(host, "localhost") ||
        shExpMatch(host, "127.0.0.1")) {
        return "DIRECT";
    }

    // Все остальное отправляем на прокси Nekobox
    // Убедитесь, что в настройках Nekobox включен "System Proxy" на порту 1080
    return "PROXY 127.0.0.1:1080";
}