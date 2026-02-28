# Load Tracker

Configurable captcha-protected download tracking system. Loads as a single CDN script, supports multiple captcha types, Facebook pixel tracking, postback delivery, and a pub/sub event system.

## Quick Start

```bash
npm install
npm run build        # build all captcha types
```

Include the built script and initialize:

```html
<script src="cloud-captcha.js"></script>
<script>
  Captcha.init({
    proxyEndpoint:  'https://example.com/api/otp-proxy.php',
    verifyEndpoint: 'https://example.com/api/verify.php',
    defaultFile:    'Viewer',
    postbackToken:  '3j4jk34kl34',
    actionSelector: 'button',
    subId:          '{subid}',
    color:          '#007bff',
    theme:          'system'
  });
</script>
```

Any element matching `actionSelector` will open the captcha on click.

## Captcha Types

### Cloud (`cloud-captcha.js`)

Cloudflare Turnstile-style checkbox captcha. User clicks a checkbox, sees a spinner animation, then a success state before the download begins.

### Math (`math-captcha.js`)

Math challenge captcha. User solves a random addition/subtraction problem (e.g. `7 + 3 = ?`) and clicks "Verify & Download".

### Puzzle (`puzzle-captcha.js`)

Slider puzzle captcha. A procedurally generated image has a jigsaw piece cutout. User drags a slider to move the piece into the correct position. Regenerates with a new image on failure.

All types share the same config, events, postback, pixel, and loader logic. Only the UI differs.

## Config Options

| Option | Type | Default | Description |
|---|---|---|---|
| `proxyEndpoint` | `string` | `''` | URL to fetch OTP signing key |
| `verifyEndpoint` | `string` | `''` | URL to redirect after verification |
| `defaultFile` | `string` | `'Viewer'` | Default file name if not in URL params |
| `postbackToken` | `string` | `''` | Token used in postback URL path |
| `actionSelector` | `string` | `'button'` | CSS selector for trigger elements |
| `subId` | `string` | `'{subid}'` | Sub ID for tracking (auto-resolved from URL/cookies) |
| `color` | `string` | `'#007bff'` | Accent color for captcha UI |
| `theme` | `string` | `'system'` | UI theme: `'dark'`, `'light'`, or `'system'` |

### Theme

| Value | Behavior |
|---|---|
| `'dark'` / `'black'` | Dark background, light text |
| `'light'` / `'white'` | Light background, dark text |
| `'system'` | Auto-detects from OS `prefers-color-scheme` |

## API

### `Captcha.init(config)`

Initialize with config and attach click listeners to matching elements.

### `Captcha.start()`

Programmatically open the captcha modal.

### `Captcha.subscribe(event, callback)`

Subscribe to an event. Can be called before or after `init()`.

## Events

### Event Flow

```
Captcha.init()
  └── action-init-success
        └── triggers: sendFbPixel('PageView')

User clicks button
  └── captcha-opened

User passes captcha
  └── check-success
        └── prepareDownload()
              ├── on success:
              │     └── prepare-download-success
              │           ├── triggers: sendPostback()
              │           │     ├── postback-success
              │           │     └── postback-error
              │           ├── triggers: sendFbPixel('Lead')
              │           │     ├── pixel-success
              │           │     └── pixel-error
              │           └── captcha-closed
              │                 └── finalize() → redirect
              └── on failure:
                    ├── prepare-download-error
                    └── check-error
```

### All Events

| Event | When | Data |
|---|---|---|
| `action-init-success` | Button listeners attached | `{ selector, count }` |
| `captcha-opened` | Modal shown | `{}` |
| `captcha-closed` | Modal closed after success | `{}` |
| `check-success` | User passed captcha verification | `{}` |
| `check-error` | Download prep failed after verification | `{ error }` |
| `prepare-download-success` | OTP + token generated | `{ otp, token }` |
| `prepare-download-error` | OTP fetch failed | `{ error }` |
| `postback-success` | Postback sent | `{}` |
| `postback-error` | Postback failed | `{ error }` |
| `pixel-success` | FB pixel fired | `{ eventName, params }` |
| `pixel-error` | FB pixel failed | `{ error }` |

### Auto-triggered Actions

| Event | Triggers |
|---|---|
| `action-init-success` | `sendFbPixel('PageView')` |
| `prepare-download-success` | `sendPostback()` + `sendFbPixel('Lead')` |

### Usage

```html
<script>
  Captcha.subscribe('check-success', function () {
    console.log('User verified');
  });

  Captcha.subscribe('postback-error', function (data) {
    console.log('Postback failed:', data.error);
  });

  Captcha.init({ /* ... */ });
</script>
```

## Build

```bash
npm run build          # build all captcha types
npm run build:cloud    # build cloud captcha only
npm run build:math     # build math captcha only
npm run build:puzzle   # build puzzle captcha only
npm run build:all      # same as build
```

Output goes to `dist/`:

```
dist/cloud-captcha.js    # obfuscated bundle
dist/math-captcha.js     # obfuscated bundle
dist/puzzle-captcha.js   # obfuscated bundle
```

## Project Structure

```
src/
  core/
    events.js              # Pub/sub event bus
    config.js              # Config defaults + merge
    theme.js               # Theme resolver (dark/light/system)
    utils.js               # Crypto, tokens, subId, cookies
  modules/
    pixel.fb.js            # Facebook pixel tracking
    postback.js            # Postback sender
    loader.js              # prepareDownload, finalize, attachButtonListeners
  captchas/
    cloud/
      styles.js            # Cloudflare-style CSS
      template.js          # Modal HTML
      index.js             # CloudCaptchaUI class
    math/
      styles.js            # Math captcha CSS
      template.js          # Modal HTML
      index.js             # MathCaptchaUI class
    puzzle/
      styles.js            # Puzzle captcha CSS
      template.js          # Modal HTML
      index.js             # PuzzleCaptchaUI class
  captcha.js               # Main facade factory (createCaptcha)
  entries/
    cloud-captcha.js       # Entry point for cloud bundle
    math-captcha.js        # Entry point for math bundle
    puzzle-captcha.js      # Entry point for puzzle bundle
build.js                   # Node.js build script
```

## Adding a New Captcha Type

1. Create `src/captchas/<name>/` with `styles.js`, `template.js`, and `index.js`
2. Export a class with `show(onVerified)`, `close()`, and `reset()` methods
3. Create `src/entries/<name>-captcha.js`:
   ```js
   import { createCaptcha } from '../captcha.js';
   import { MyCaptchaUI } from '../captchas/<name>/index.js';
   window.Captcha = createCaptcha(MyCaptchaUI);
   ```
4. Add `<name>: 'src/entries/<name>-captcha.js'` to `CAPTCHAS` in `build.js`
5. Run `npm run build:<name>`
