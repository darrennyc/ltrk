import { createCaptcha } from '../captcha.js';
import { MathCaptchaUI } from '../captchas/math/index.js';

window.Captcha = createCaptcha(MathCaptchaUI);
