export const CSS =
    '.pz-overlay{position:fixed;inset:0;background:var(--captcha-overlay,rgba(0,0,0,.45));display:none;align-items:center;justify-content:center;z-index:10000;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}' +
    '.pz-overlay.active{display:flex}' +
    '.puzzle-box{width:320px;background:var(--captcha-bg,#1a1a1a);border:1px solid var(--captcha-border,#333);border-radius:8px;box-shadow:0 4px 20px var(--captcha-shadow,rgba(0,0,0,.5));overflow:hidden;font-family:"Inter",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;animation:pzPopIn .2s ease}' +
    '@keyframes pzPopIn{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:scale(1)}}' +
    '.puzzle-header{padding:14px 18px;border-bottom:1px solid var(--captcha-border,#333);background:var(--captcha-bg-alt,#222)}' +
    '.puzzle-header h5{margin:0;font-size:15px;font-weight:600;color:var(--captcha-text,#e0e0e0)}' +
    '.puzzle-body{padding:18px}' +
    '.puzzle-canvas-wrap{position:relative;width:284px;height:160px;margin:0 auto 14px;border-radius:4px;overflow:hidden}' +
    '.puzzle-canvas-wrap canvas{display:block}' +
    '.puzzle-piece{position:absolute;top:0;left:0;filter:drop-shadow(2px 2px 4px rgba(0,0,0,.5));pointer-events:none}' +
    '.puzzle-slider{position:relative;width:284px;height:38px;margin:0 auto 8px;background:var(--captcha-input-bg,#111);border:1px solid var(--captcha-input-border,#444);border-radius:19px;box-sizing:border-box;user-select:none;-webkit-user-select:none;touch-action:none}' +
    '.puzzle-slider-fill{position:absolute;top:0;left:0;height:100%;border-radius:19px;background:var(--captcha-color,#007bff);opacity:.2;pointer-events:none}' +
    '.puzzle-slider-thumb{position:absolute;top:3px;left:3px;width:30px;height:30px;border-radius:50%;background:var(--captcha-color,#007bff);display:flex;align-items:center;justify-content:center;cursor:grab;touch-action:none}' +
    '.puzzle-slider-thumb:active{cursor:grabbing}' +
    '.puzzle-slider-thumb svg{width:14px;height:14px;fill:#fff}' +
    '.puzzle-slider.success .puzzle-slider-thumb{background:#2daa4f}' +
    '.puzzle-slider.success .puzzle-slider-fill{background:#2daa4f;opacity:.3}' +
    '.puzzle-hint{text-align:center;font-size:12px;color:var(--captcha-text-muted,#999);margin:0}' +
    '.puzzle-error{margin-top:8px;text-align:center;font-size:12px;color:#e74c3c;display:none}' +
    '.puzzle-error.show{display:block}' +
    '@keyframes pzShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}' +
    '.puzzle-canvas-wrap.shake{animation:pzShake .4s ease}' +
    '.puzzle-footer{padding:10px 18px;border-top:1px solid var(--captcha-border,#333);background:var(--captcha-bg-alt,#222);text-align:center}' +
    '.puzzle-footer span{font-size:11px;color:var(--captcha-text-faint,#666)}';
