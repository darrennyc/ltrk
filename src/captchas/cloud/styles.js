export const CSS =
    '.cdl-overlay{position:fixed;inset:0;background:var(--captcha-overlay,rgba(0,0,0,.45));display:none;align-items:center;justify-content:center;z-index:10000;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}' +
    '.cdl-overlay.active{display:flex}' +
    '.cf-turnstile-container{animation:cfPopIn .2s ease}' +
    '@keyframes cfPopIn{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:scale(1)}}' +
    '.cf-widget{width:320px;background:var(--captcha-bg,#1a1a1a);border:1px solid var(--captcha-border,#333);border-radius:4px;box-shadow:0 2px 12px var(--captcha-shadow,rgba(0,0,0,.4));overflow:hidden;font-family:"Inter",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;user-select:none;-webkit-user-select:none}' +
    '.cf-main-row{display:flex;align-items:center;justify-content:space-between;padding:16px 18px;background:var(--captcha-bg,#1a1a1a)}' +
    '.cf-left{display:flex;align-items:center;gap:12px}' +
    '.cf-right{display:flex;flex-direction:column;align-items:flex-end;gap:2px}' +
    '.cf-success-row{display:none}' +
    '.cf-success-row.active{display:flex;animation:cfSlide .3s ease}' +
    '.cf-success-check{flex-shrink:0;width:30px;height:30px;background:var(--captcha-color,#007bff);border-radius:50%;display:flex;align-items:center;justify-content:center;animation:cfCheckPop .3s ease}' +
    '.cf-success-check svg{width:16px;height:16px;fill:#fff}' +
    '.cf-success-text{font-size:16px;font-weight:500;color:var(--captcha-text-dim,#d0d0d0)}' +
    '.cf-checkbox-wrap{flex-shrink:0;width:26px;height:26px;cursor:pointer;outline:none}' +
    '.cf-checkbox-inner{width:26px;height:26px;border:2px solid var(--captcha-checkbox-border,#555);border-radius:3px;display:flex;align-items:center;justify-content:center;transition:all .2s ease;background:var(--captcha-checkbox-bg,#111);position:relative}' +
    '.cf-checkbox-wrap:hover .cf-checkbox-inner{border-color:var(--captcha-checkbox-hover,#888)}' +
    '.cf-checkbox-wrap:focus .cf-checkbox-inner{border-color:var(--captcha-checkbox-hover,#888);box-shadow:0 0 0 2px rgba(128,128,128,.15)}' +
    '.cf-checkbox-wrap.checking .cf-checkbox-inner{border-color:transparent}' +
    '.cf-checkbox-wrap.checked .cf-checkbox-inner{border-color:var(--captcha-color,#007bff);background:var(--captcha-color,#007bff)}' +
    '.cf-check-icon{display:none;width:16px;height:16px;fill:#fff}' +
    '.cf-checkbox-wrap.checked .cf-check-icon{display:block;animation:cfCheckPop .3s ease}' +
    '@keyframes cfCheckPop{0%{transform:scale(0)}60%{transform:scale(1.2)}100%{transform:scale(1)}}' +
    '.cf-spin{display:none;width:20px;height:20px;border:2.5px solid var(--captcha-spin-track,#444);border-top-color:var(--captcha-color,#007bff);border-radius:50%;position:absolute}' +
    '.cf-checkbox-wrap.checking .cf-spin{display:block;animation:cfSpin .7s linear infinite}' +
    '@keyframes cfSpin{to{transform:rotate(360deg)}}' +
    '@keyframes cfSlide{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}' +
    '.cf-text{font-size:15px;color:var(--captcha-text-dim,#d0d0d0);font-weight:400;user-select:none;cursor:default;line-height:1}' +
    '.cf-logo{display:flex;flex-direction:column;align-items:flex-end;gap:1px}' +
    '.cf-logo-icon{height:28px;width:auto}' +
    '.cf-logo-text{font-size:11px;font-weight:700;color:var(--captcha-text-subtle,#888);letter-spacing:.5px}' +
    '.cf-links{display:flex;align-items:center;gap:4px;font-size:10px}' +
    '.cf-links a{color:var(--captcha-text-subtle,#888);text-decoration:none}' +
    '.cf-links a:hover{text-decoration:underline}' +
    '.cf-links span{color:var(--captcha-text-faint,#555)}';
