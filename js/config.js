(function () {
    const protocoloHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
    const origenActual = protocoloHttp ? window.location.origin : '';
    const apiUrlManual = (window.__FLOTASMART_API_URL__ || '').trim().replace(/\/$/, '');
    const apiUrl = apiUrlManual || origenActual || 'http://localhost:3000';

    window.FLOTA_CONFIG = Object.freeze({
        API_URL: apiUrl
    });
})();
