const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'projects', 'hms');
const TEMP_USER_DATA = path.join(__dirname, '..', '.chrome-temp');
const LOG_FILE = path.join(__dirname, 'capture.log');

function log(msg) {
  const line = `[${new Date().toISOString()}] ${msg}\n`;
  console.log(line.trim());
  fs.appendFileSync(LOG_FILE, line);
}

fs.writeFileSync(LOG_FILE, 'Started capture script\n');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}
if (!fs.existsSync(TEMP_USER_DATA)) {
  fs.mkdirSync(TEMP_USER_DATA, { recursive: true });
}

const authData = {
  accessToken: "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZGl0aS5yYW9Abmlzc2NoYXlkZW1vLmNvbSIsImlhdCI6MTc5NTc3MTI2MSwiZXhwIjoxNzk1ODU3NjYxLCJ1c2VySWQiOiI5OTJkMzY1MC0xNDViLTRiMGEtYTliMi04NTI4ZGM2NGIxNmIiLCJjbGluaWNJZCI6Ijg2ZWU5MGYxLTI2MjgtNGU4Yi1iMDg0LWNhNzQ5NTk2YTQyYiIsImNsaW5pY05hbWUiOiJOaXNzY2hheSBNZW1vcmlhbCBIb3NwaXRhbCIsInJvbGUiOiJBRE1JTiIsIm5hbWUiOiJEci4gQWRpdGkgUmFvIn0.bqVHQbdnKKhjaQ4188v3wSlzWTxNZPKcnljJbuAQfDk",
  refreshToken: "64981f02-e59a-49f5-8e80-6ce38100446b",
  user: JSON.stringify({
    id: "992d3650-145b-4b0a-a9b2-8528dc64b16b",
    name: "Dr. Aditi Rao",
    email: "aditi.rao@nisschaydemo.com",
    role: "ADMIN",
    clinicId: "86ee90f1-2628-4e8b-b084-ca749596a42b",
    clinicName: "Nisschay Memorial Hospital"
  })
};

const pagesToCapture = [
  { name: 'hero-dashboard.png', path: '/dashboard', width: 1440, height: 900 },
  { name: 'token-queue.png', path: '/queue', width: 1440, height: 900 },
  { name: 'appointments.png', path: '/appointments', width: 1440, height: 900 },
  { name: 'patient-records.png', path: '/patients', width: 1440, height: 900 },
  { name: 'billing.png', path: '/billing', width: 1440, height: 900 },
  { name: 'reports.png', path: '/reports', width: 1440, height: 900 },
];

async function capture() {
  log('Launching Chrome with isolated userDataDir...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    userDataDir: TEMP_USER_DATA,
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      '--window-size=1440,900'
    ]
  });

  const page = await browser.newPage();

  // Inject localStorage on document creation so auth is present before any script runs
  await page.evaluateOnNewDocument((auth) => {
    try {
      localStorage.setItem('accessToken', auth.accessToken);
      localStorage.setItem('refreshToken', auth.refreshToken);
      localStorage.setItem('user', auth.user);
    } catch (e) {
      console.error('Failed to set localStorage', e);
    }
  }, authData);

  log('Auth handler registered.');

  for (const item of pagesToCapture) {
    log(`Navigating to ${item.path}...`);
    await page.setViewport({ width: item.width, height: item.height, deviceScaleFactor: 2 });
    
    // Use timeout: 0 to wait for compilation if needed
    await page.goto(`http://127.0.0.1:3001${item.path}`, { waitUntil: 'domcontentloaded', timeout: 0 });
    
    log(`Loaded ${item.path}, waiting for hydration...`);
    await new Promise(r => setTimeout(r, 4500));

    const outPath = path.join(OUTPUT_DIR, item.name);
    await page.screenshot({ path: outPath, type: 'png' });
    log(`✓ Successfully saved screenshot: ${item.name}`);
  }

  await browser.close();
  log('ALL SCREENSHOTS CAPTURED SUCCESSFULLY!');
}

capture().catch(err => {
  log('Capture error: ' + (err.stack || err.message));
  process.exit(1);
});
