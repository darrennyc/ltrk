export const CSS =
    '.mc-overlay{position:fixed;inset:0;background:var(--captcha-overlay,rgba(0,0,0,.45));display:none;align-items:center;justify-content:center;z-index:10000;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}' +
    '.mc-overlay.active{display:flex}' +
    '.captcha-box{width:340px;background:var(--captcha-bg,#1a1a1a);border:1px solid var(--captcha-border,#333);border-radius:8px;box-shadow:0 4px 20px var(--captcha-shadow,rgba(0,0,0,.5));overflow:hidden;font-family:"Inter",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;animation:mcPopIn .2s ease}' +
    '@keyframes mcPopIn{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:scale(1)}}' +
    '.captcha-header{padding:14px 18px;border-bottom:1px solid var(--captcha-border,#333);background:var(--captcha-bg-alt,#222)}' +
    '.captcha-header h5{margin:0;font-size:15px;font-weight:600;color:var(--captcha-text,#e0e0e0)}' +
    '.captcha-content{padding:18px}' +
    '.captcha-subtitle{margin:0 0 14px;font-size:13px;color:var(--captcha-text-muted,#999);line-height:1.4}' +
    '.math-challenge{display:flex;align-items:center;gap:10px;margin-bottom:14px;width:100%}' +
    '.math-question{font-size:20px;font-weight:700;color:var(--captcha-text,#fff);flex-shrink:0;text-align:center}' +
    '.math-answer{flex:1;padding:8px 12px;border:2px solid var(--captcha-input-border,#444);border-radius:4px;background:var(--captcha-input-bg,#111);color:var(--captcha-text,#fff);font-size:16px;outline:none;transition:border-color .2s;box-sizing:border-box;text-align:center;min-width:0}' +
    '.math-answer:focus{border-color:var(--captcha-color,#007bff)}' +
    '.math-answer::placeholder{color:var(--captcha-text-faint,#666)}' +
    '.verify-button{width:100%;padding:10px;border:none;border-radius:4px;background:var(--captcha-color,#007bff);color:#fff;font-size:14px;font-weight:600;cursor:pointer;transition:opacity .2s;box-sizing:border-box}' +
    '.verify-button:hover{opacity:.9}' +
    '.verify-button:disabled{opacity:.5;cursor:not-allowed}' +
    '.captcha-error{margin-top:10px;font-size:12px;color:#e74c3c;display:none}' +
    '.captcha-error.show{display:block}' +
    '.captcha-footer{padding:10px 18px;border-top:1px solid var(--captcha-border,#333);background:var(--captcha-bg-alt,#222);text-align:center}' +
    '.captcha-footer span{font-size:11px;color:var(--captcha-text-faint,#666)}';
