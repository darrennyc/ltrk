const DEFAULTS = {
    proxyEndpoint: '',
    verifyEndpoint: '',
    defaultFile: 'Viewer',
    postbackToken: '',
    actionSelector: 'button',
    subId: '{subid}',
    color: '#007bff',
    theme: 'system'
};

let config = { ...DEFAULTS };

export function setConfig(userConfig) {
    config = { ...DEFAULTS, ...userConfig };
}

export function getConfig() {
    return config;
}
