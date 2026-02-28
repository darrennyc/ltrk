import { createCaptcha } from '../captcha.js';
import { CloudCaptchaUI } from '../captchas/cloud/index.js';

window.Captcha = createCaptcha(CloudCaptchaUI);
