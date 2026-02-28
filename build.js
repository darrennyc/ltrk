const { rollup } = require('rollup');
const JavaScriptObfuscator = require('javascript-obfuscator');
const fs = require('fs');
const path = require('path');

const CAPTCHAS = {
    cloud: 'src/entries/cloud-captcha.js',
    math: 'src/entries/math-captcha.js',
    puzzle: 'src/entries/puzzle-captcha.js',
};

const DIST = path.join(__dirname, 'dist');

async function buildCaptcha(name) {
    const entry = CAPTCHAS[name];
    if (!entry) {
        console.error(`Unknown captcha type: "${name}". Available: ${Object.keys(CAPTCHAS).join(', ')}`);
        process.exit(1);
    }

    console.log(`\n  Building "${name}" ...`);

    // Step 1: Rollup bundle (IIFE, no minification yet)
    const bundle = await rollup({ input: entry });

    const { output } = await bundle.generate({
        format: 'iife',
        name: 'Captcha',
        sourcemap: false,
    });

    const rawCode = output[0].code;

    // Step 2: Obfuscate
    const finalCode = JavaScriptObfuscator.obfuscate(rawCode, {
        compact: true,
        controlFlowFlattening: true,
        controlFlowFlatteningThreshold: 0.5,
        deadCodeInjection: true,
        deadCodeInjectionThreshold: 0.2,
        stringArray: true,
        stringArrayEncoding: ['base64'],
        stringArrayThreshold: 0.7,
        selfDefending: false,
        disableConsoleOutput: false,
    }).getObfuscatedCode();

    // Write outputs
    if (!fs.existsSync(DIST)) fs.mkdirSync(DIST, { recursive: true });

    const baseName = `${name}-captcha`;
    fs.writeFileSync(path.join(DIST, `${baseName}.js`), finalCode);

    const sizeKB = (Buffer.byteLength(finalCode) / 1024).toFixed(1);
    console.log(`  ✓ dist/${baseName}.js    (${sizeKB} KB, obfuscated)`);

    await bundle.close();
}

async function main() {
    const arg = process.argv[2] || 'all';
    const targets = arg === 'all' ? Object.keys(CAPTCHAS) : [arg];

    console.log('Load Tracker — Build');
    console.log('====================');

    for (const name of targets) {
        await buildCaptcha(name);
    }

    console.log('\nDone.\n');
}

main().catch(err => {
    console.error('Build failed:', err);
    process.exit(1);
});
