/**
 * Dependency-free user-agent classifier.
 *
 * Deliberately coarse: the dashboard needs "Chrome · Windows · Mobile", not a
 * forensic fingerprint. `bot` is used to keep crawlers/beacons out of the data.
 */

export interface ParsedUA {
  browser: string | null;
  os: string | null;
  device: string | null;
  bot: boolean;
}

const BOT_RE =
  /\b(bot|crawler|spider|slurp|facebookexternalhit|facebookcatalog|preview|lighthouse|pingdom|uptimerobot|uptime|monitoring|headlesschrome|headless|googlebot|bingbot|yandex|baidu|duckduckbot|applebot|semrush|ahrefs|mj12bot|dotbot|screaming frog|python-requests|python-httpx|go-http-client|okhttp|java|libwww|wget|curl|postman|insomnia|node-fetch|axios|scrapy|phantomjs|selenium|webdriver)\b/i;

const MOBILE_RE =
  /\b(iphone|ipod|android.*(mobile|build)|windows phone|blackberry|iemobile|opera mini|opera mobi|mobile safari)\b/i;
const TABLET_RE = /\b(ipad|tablet|playbook|silk|(android(?!.*mobile))|kindle|safari.*touch)\b/i;

const BROWSERS: Array<[RegExp, string]> = [
  [/\bedg(?:e|a)?\/([\d.]+)/i, "Edge"],
  [/\bopr\/([\d.]+)/i, "Opera"],
  [/\bsamsungbrowser\/([\d.]+)/i, "Samsung Internet"],
  [/\bvivaldi\/([\d.]+)/i, "Vivaldi"],
  [/\bbrave\/([\d.]+)/i, "Brave"],
  [/\bfirefox\/([\d.]+)/i, "Firefox"],
  [/\bchrome\/([\d.]+)/i, "Chrome"],
  [/\bcrios\/([\d.]+)/i, "Chrome"],
  [/\bversion\/([\d.]+).*safari/i, "Safari"],
  [/\bsafari\/([\d.]+)/i, "Safari"],
];

const SYSTEMS: Array<[RegExp, string]> = [
  [/\bwindows nt 10/i, "Windows 10/11"],
  [/\bwindows nt/i, "Windows"],
  [/\bwindows phone/i, "Windows Phone"],
  [/\bipad|iphone|ipod|ios\b/i, "iOS"],
  [/\bmac os x|macintosh/i, "macOS"],
  [/\bandroid\b/i, "Android"],
  [/\bcr os\b/i, "ChromeOS"],
  [/\bubuntu\b/i, "Ubuntu"],
  [/\blinux\b/i, "Linux"],
];

export function parseUserAgent(raw: string | null | undefined): ParsedUA {
  const ua = (raw ?? "").trim();
  if (!ua) return { browser: null, os: null, device: null, bot: false };

  const bot = BOT_RE.test(ua);

  let device: string | null = null;
  if (MOBILE_RE.test(ua)) device = "Mobile";
  else if (TABLET_RE.test(ua)) device = "Tablet";
  else if (!bot) device = "Desktop";

  let browser: string | null = null;
  for (const [re, name] of BROWSERS) {
    if (re.test(ua)) {
      browser = name;
      break;
    }
  }

  let os: string | null = null;
  for (const [re, name] of SYSTEMS) {
    if (re.test(ua)) {
      os = name;
      break;
    }
  }

  if (bot) device = "Bot";

  return { browser, os, device, bot };
}

/** Short, readable label for the UI (`Chrome · Windows · Desktop`). */
export function describeUA(parsed: Pick<ParsedUA, "browser" | "os" | "device">): string {
  return [parsed.browser, parsed.os, parsed.device].filter(Boolean).join(" · ") || "Unknown device";
}
