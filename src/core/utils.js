export function getCookie(name) {
    const escaped = name.replace(/([.$?*|{}()\[\]\\\/+^])/g, '\\$1');
    const match = document.cookie.match(new RegExp('(?:^|; )' + escaped + '=([^;]*)'));
    return match ? decodeURIComponent(match[1]) : null;
}

export function setCookie(name, value, days = 30, path = '/') {
    let expires = '';
    if (days) {
        const date = new Date();
        date.setTime(date.getTime() + days * 86400000);
        expires = '; expires=' + date.toUTCString();
    }
    document.cookie = encodeURIComponent(name) + '=' + encodeURIComponent(value) + expires + '; path=' + path;
}

export async function hmacSHA256(key, message) {
    const encoder = new TextEncoder();
    const cryptoKey = await crypto.subtle.importKey(
        'raw',
        encoder.encode(key),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
    );
    const signature = await crypto.subtle.sign('HMAC', cryptoKey, encoder.encode(message));
    return Array.from(new Uint8Array(signature))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
}

export function base64UrlEncode(str) {
    return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export async function generateOTP(otpId, signingKey, file, expiresAt) {
    const data = JSON.stringify({ id: otpId, file, exp: expiresAt });
    const dataB64 = base64UrlEncode(data);
    const signature = await hmacSHA256(signingKey, dataB64);
    return `${dataB64}.${signature}`;
}

export function generateToken() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
        return crypto.randomUUID();
    }
    const array = new Uint8Array(16);
    crypto.getRandomValues(array);
    return Array.from(array, b => b.toString(16).padStart(2, '0')).join('');
}

export function getSubId(configSubId) {
    if (configSubId && !configSubId.includes('{')) {
        return configSubId;
    }

    const localSubId = localStorage.getItem('subid');
    if (localSubId && localSubId !== '{subid}') {
        return localSubId;
    }

    const params = new URLSearchParams(window.location.search);
    return params.get('_subid')
        || params.get('subid')
        || params.get('click_id')
        || params.get('click')
        || getCookie('subid')
        || getCookie('_subid')
        || getCookie('click_id')
        || getCookie('click')
        || 'unknown-subid';
}
