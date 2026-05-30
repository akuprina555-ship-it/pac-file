function FindProxyForURL(url, host) {
    if (shExpMatch(host, "*.ru") || 
        shExpMatch(host, "*.su") || 
        shExpMatch(host, "*.рф")) {
        return "DIRECT";
    }
    // Это связь браузера с Nekobox
    return "PROXY 127.0.0.1:2080"; 
}
