import { createCaptcha } from '../captcha.js';
import { PuzzleCaptchaUI } from '../captchas/puzzle/index.js';

window.Captcha = createCaptcha(PuzzleCaptchaUI);
