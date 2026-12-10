/**
 * 화면을 그린다. 글은 content.ts, 스타일은 styles.ts 가 맡는다.
 * 한국어가 기본이고 /en 아래가 영어다.
 *
 * 구조에 둔 규칙
 *  - 섹션마다 배지를 얹지 않는다. 제목과 한 문단으로 연다.
 *  - 기능을 카드로 늘어놓지 않는다. 이름과 설명을 짝지은 정의 목록으로 둔다.
 *  - 화면 캡처는 실제 앱 캡처를 줄여 쓴다(Screenshots/ 에서 왔다). 기기 테두리를
 *    그려 넣지 않는다 — 가짜 목업처럼 보인다.
 *  - 히어로의 캡처만 바로 받고 나머지는 loading="lazy" 로 미룬다.
 */
import { CSS } from "./styles";
import { COPY, type Copy, type Lang } from "./content";

export const SITE = "https://zeroplayer.zerolive.co.kr";
export const APP_STORE_URL = "https://apps.apple.com/kr/app/zeroplayer/id1610259595";
/** App Store 앱 ID. 사파리 스마트 배너(apple-itunes-app)가 이 값으로 앱을 찾는다. */
export const APP_ID = "1610259595";
export const REPO_URL = "https://github.com/leonardo204/zeroplayer";
export const CONTACT_EMAIL = "zerolive7@gmail.com";
export const APP_NAME = "zeroPlayer";
export const APP_VERSION = "2.1";
export const MIN_IOS = "17.0";

function paths(lang: Lang) {
	const base = lang === "en" ? "/en" : "";
	return {
		home: base === "" ? "/" : base,
		privacy: `${base}/privacy`,
		support: `${base}/support`,
		other: lang === "en" ? "/" : "/en",
	};
}

function esc(s: string): string {
	return s
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");
}

/** 줄을 나눌 자리(\n)를 <br> 로 바꾼다. 좁은 화면에서는 CSS 가 이 br 을 감춘다. */
function lines(s: string): string {
	return esc(s).split("\n").join("<br> ");
}

/**
 * 상황 다섯 개 앞에 붙는 글리프.
 *
 * 앱은 SF Symbols 를 쓰지만 웹에서는 쓸 수 없어서 같은 뜻의 선 아이콘을 직접 그렸다.
 * 앱의 프리셋 기본값(`Preset.defaults()`)에 있는 기호와 짝을 맞춘다 —
 * moon.zzz.fill, car.fill, book.fill, laptopcomputer, sunrise.fill.
 */
const GLYPH: Record<string, string> = {
	moon: `<path d="M18.4 14.1A7.3 7.3 0 0 1 7.9 4.7a6.1 6.1 0 1 0 10.5 9.4z"/>`,
	car: `<path d="M6.2 13.4l1.4-4A1.8 1.8 0 0 1 9.3 8.1h3.4a1.8 1.8 0 0 1 1.7 1.3l1.4 4"/><rect x="3.9" y="13.4" width="14.2" height="3.6" rx="1.3"/><path d="M7 17v1M15 17v1"/>`,
	book: `<path d="M11 7.3v11"/><path d="M11 7.3c-1.4-.9-3.4-1.2-5.8-1v10.2c2.4-.2 4.4.1 5.8 1"/><path d="M11 7.3c1.4-.9 3.4-1.2 5.8-1v10.2c-2.4-.2-4.4.1-5.8 1"/>`,
	laptop: `<rect x="5.2" y="6.5" width="11.6" height="8" rx="1.2"/><path d="M3.4 17.1h15.2"/>`,
	sunrise: `<path d="M3.6 17.1h14.8"/><path d="M7 13.3a4 4 0 0 1 8 0"/><path d="M11 5.3v2.2M5.7 7.8l1.5 1.5M16.3 7.8l-1.5 1.5"/>`,
};

function glyph(key: string): string {
	return `<svg class="g" width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor"
 stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GLYPH[key] ?? ""}</svg>`;
}

/** 화면 캡처 한 장. 한국어·영어 캡처를 따로 둔다. */
function shot(file: string, lang: Lang, alt: string, eager = false): string {
	return `<div class="shot"><img src="/assets/shots/${file}-${lang}.jpg" alt="${esc(alt)}"
 width="430" height="932" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}></div>`;
}

function appStoreBadge(c: Copy): string {
	return `<a href="${APP_STORE_URL}" target="_blank" rel="noopener" class="badge" aria-label="${esc(c.badgeAria)}">
  <svg width="162" height="48" viewBox="0 0 162 48" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <rect width="162" height="48" rx="9" fill="#111"/>
    <path d="M28.9 24.6c0-3.1 2.5-4.6 2.7-4.7-1.5-2.1-3.7-2.4-4.5-2.5-1.9-.2-3.8 1.1-4.7 1.1-1 0-2.5-1.1-4.1-1.1-2.1 0-4.1 1.2-5.1 3.1-2.2 3.8-.6 9.4 1.5 12.5 1.1 1.5 2.3 3.2 4 3.1 1.6-.1 2.2-1 4.2-1s2.5 1 4.2 1c1.7 0 2.9-1.5 4-3 1.3-1.7 1.8-3.4 1.8-3.5-.1 0-3.5-1.3-3.5-5.3zm-3.1-9.7c.9-1.1 1.5-2.6 1.3-4.2-1.3.1-2.9.9-3.8 2-.8 1-1.5 2.5-1.3 4 1.4.1 2.9-.7 3.8-1.8z" fill="#fff"/>
    <text x="50" y="20" font-family="-apple-system,BlinkMacSystemFont,sans-serif" font-size="9" fill="#fff" letter-spacing=".4">${esc(c.badgeSmall)}</text>
    <text x="50" y="36" font-family="-apple-system,BlinkMacSystemFont,sans-serif" font-size="17" font-weight="600" fill="#fff" letter-spacing="-.3">${esc(c.badgeBig)}</text>
  </svg>
</a>`;
}

/**
 * 같은 사람이 만든 다른 앱 — 바닥글에 서로를 걸어 둔다.
 *
 * 서브도메인끼리 서로 모르는 채 떨어져 있으면 검색 엔진이 각자를 외딴 섬으로 보고
 * robots.txt 만 확인하고 돌아간다. 새로 만든 곳일수록 그렇다.
 */
const SIBLINGS: { host: string; ko: string; en: string }[] = [
	{ host: "lnhud", ko: "LnHud", en: "LnHud" },
	{ host: "md-editor", ko: "MarkChartEditor", en: "MarkChartEditor" },
	{ host: "golf", ko: "라운드온", en: "RoundOn" },
	{ host: "wander", ko: "Wandery", en: "Wandery" },
	{ host: "hamzzi-diet", ko: "햄찌 다이어트", en: "햄찌 다이어트" },
	{ host: "live-translate", ko: "Cross-liveTranslate", en: "Cross-liveTranslate" },
	{ host: "zeroplayer", ko: "zeroPlayer", en: "zeroPlayer" },
	{ host: "deck", ko: "zerodeck", en: "zerodeck" },
];
const SELF_HOST = "zeroplayer";
const PORTFOLIO = "https://me.zerolive.co.kr";

function siblingLinks(lang: Lang): string {
	return SIBLINGS.filter((s) => s.host !== SELF_HOST)
		.map((s) => `<a href="https://${s.host}.zerolive.co.kr/">${esc(lang === "en" ? s.en : s.ko)}</a>`)
		.join("<span aria-hidden=\"true\">·</span>");
}

interface ShellOpts {
	lang: Lang;
	title: string;
	desc: string;
	keywords?: string;
	canonical: string;
	altKo: string;
	altEn: string;
	body: string;
	jsonLd?: unknown[];
}

function shell(o: ShellOpts): string {
	const c = COPY[o.lang];
	const p = paths(o.lang);
	const ld = [siteJsonLd(o.lang), orgJsonLd(), ...(o.jsonLd ?? [])]
		.map((x) => `<script type="application/ld+json">${JSON.stringify(x)}</script>`)
		.join("\n");

	return `<!DOCTYPE html>
<html lang="${c.htmlLang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.desc)}">
${o.keywords ? `<meta name="keywords" content="${esc(o.keywords)}">` : ""}
<meta name="author" content="zerolive">
<meta name="theme-color" content="#ffffff">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<link rel="canonical" href="${o.canonical}">
<link rel="alternate" hreflang="ko" href="${o.altKo}">
<link rel="alternate" hreflang="en" href="${o.altEn}">
<link rel="alternate" hreflang="x-default" href="${o.altKo}">
<meta property="og:site_name" content="${APP_NAME}">
<meta property="og:title" content="${esc(o.title)}">
<meta property="og:description" content="${esc(o.desc)}">
<meta property="og:url" content="${o.canonical}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${o.lang === "ko" ? "ko_KR" : "en_US"}">
<meta property="og:image" content="${SITE}${o.lang === "en" ? "/assets/og-en.jpg" : "/assets/og.jpg"}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(c.ogImageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(o.title)}">
<meta name="twitter:description" content="${esc(o.desc)}">
<meta name="twitter:image" content="${SITE}${o.lang === "en" ? "/assets/og-en.jpg" : "/assets/og.jpg"}">
<meta name="twitter:image:alt" content="${esc(c.ogImageAlt)}">
<meta name="apple-itunes-app" content="app-id=${APP_ID}">
<link rel="icon" href="/assets/icon.png">
<link rel="apple-touch-icon" href="/assets/icon.png">
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" rel="stylesheet">
<style>${CSS}</style>
${ld}
</head>
<body>

<div class="nav">
  <div class="wrap">
    <a href="${p.home}" class="brand">
      <img src="/assets/icon.png" alt="" width="26" height="26">
      <span>${APP_NAME}</span>
    </a>
    <nav>
      <a href="${p.home}#features">${esc(c.navFeatures)}</a>
      <a href="${p.home}#alarm">${esc(c.navAlarm)}</a>
      <a href="${p.home}#privacy">${esc(c.navPrivacy)}</a>
      <a href="${p.home}#faq">${esc(c.navFaq)}</a>
      <a href="${p.support}">${esc(c.navSupport)}</a>
    </nav>
    <a class="lang" href="${p.other}" hreflang="${o.lang === "ko" ? "en" : "ko"}">${esc(c.langSwitch)}</a>
  </div>
</div>

${o.body}

<footer>
  <div class="wrap">
    <div class="rowa">
      <span>© 2026 ${APP_NAME} · <a href="${PORTFOLIO}${o.lang === "en" ? "/en" : "/ko"}">${esc(c.footerAbout)}</a></span>
      <span>
        <a href="${p.privacy}">${esc(c.footerPrivacy)}</a> ·
        <a href="${p.support}">${esc(c.footerSupport)}</a> ·
        <a href="mailto:${CONTACT_EMAIL}">${esc(c.footerContact)}</a>
      </span>
    </div>
    <div class="rowb"><span class="lbl">${esc(c.footerMore)}</span>${siblingLinks(o.lang)}</div>
  </div>
</footer>

</body>
</html>`;
}

/* ── 구조화 데이터 ─────────────────────────────────────────── */

/** 사이트 자체를 설명한다. 검색 결과에 사이트 이름이 제대로 표기되게 한다. */
function siteJsonLd(lang: Lang): unknown {
	const c = COPY[lang];
	return {
		"@context": "https://schema.org",
		"@type": "WebSite",
		"@id": SITE + "/#website",
		name: APP_NAME,
		url: SITE + "/",
		description: c.desc,
		inLanguage: ["ko", "en"],
		publisher: { "@id": SITE + "/#publisher" },
	};
}

function orgJsonLd(): unknown {
	return {
		"@context": "https://schema.org",
		"@type": "Person",
		"@id": SITE + "/#publisher",
		name: "zerolive",
		alternateName: "YONGSUB LEE",
		url: PORTFOLIO,
		email: CONTACT_EMAIL,
		sameAs: [REPO_URL, PORTFOLIO],
	};
}

function appJsonLd(lang: Lang): unknown {
	const c = COPY[lang];
	return {
		"@context": "https://schema.org",
		"@type": "MobileApplication",
		name: APP_NAME,
		operatingSystem: `iOS ${MIN_IOS}+`,
		applicationCategory: "MultimediaApplication",
		softwareVersion: APP_VERSION,
		description: c.desc,
		url: SITE + (lang === "en" ? "/en" : "/"),
		downloadUrl: APP_STORE_URL,
		installUrl: APP_STORE_URL,
		image: SITE + "/assets/icon.png",
		screenshot: c.shots.map((s) => `${SITE}/assets/shots/${s.file}-${lang}.jpg`),
		featureList: c.defs.map((d) => d.k),
		inLanguage: ["ko", "en"],
		author: { "@id": SITE + "/#publisher" },
		offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
	};
}

function faqJsonLd(lang: Lang): unknown {
	const c = COPY[lang];
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: c.faqs.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: { "@type": "Answer", text: f.a },
		})),
	};
}

/* ── 랜딩 ─────────────────────────────────────────────────── */

export function renderLanding(lang: Lang): string {
	const c = COPY[lang];
	const p = paths(lang);

	const moods = c.moods
		.map(
			(m) => `<div class="mood">
        ${glyph(m.glyph)}
        <div class="n">${esc(m.name)}</div>
        <div class="d">${esc(m.desc)}</div>
        <div class="t">${esc(m.timer)}</div>
      </div>`,
		)
		.join("\n      ");

	const strip = c.shots
		.map(
			(s) => `<figure>
        ${shot(s.file, lang, s.title)}
        <figcaption><b>${esc(s.title)}</b>${esc(s.caption)}</figcaption>
      </figure>`,
		)
		.join("\n      ");

	const defs = c.defs
		.map(
			(d) => `<div class="def">
        <dt>${esc(d.k)}</dt>
        <dd>${esc(d.v)}${d.sub ? `<span class="sub">${esc(d.sub)}</span>` : ""}</dd>
      </div>`,
		)
		.join("\n      ");

	const tones = c.tones
		.map((t) => `<div class="tone"><b>${esc(t.name)}</b><i>${esc(t.by)}</i></div>`)
		.join("\n        ");

	const specs = c.specs
		.map((s) => `<div><dt>${esc(s.k)}</dt><dd>${esc(s.v)}</dd></div>`)
		.join("\n      ");

	const faqs = c.faqs
		.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`)
		.join("\n      ");

	const body = `
<main>

<header class="hero">
  <div class="wrap hero-grid">
    <div>
      <h1 class="h-hero">${lines(c.heroTitle)}</h1>
      <p class="lede">${esc(c.heroLede)}</p>
      <div class="hero-cta">${appStoreBadge(c)}</div>
      <p class="hero-spec">${c.heroSpec.map((s) => `<span>${esc(s)}</span>`).join("")}</p>
    </div>
    ${shot("presets", lang, c.heroShotAlt, true)}
  </div>
</header>

<section class="sec" id="situations">
  <div class="wrap">
    <div class="sec-head">
      <h2 class="h-sec">${esc(c.moodsTitle)}</h2>
      <p class="lede">${esc(c.moodsLede)}</p>
    </div>
    <div class="moods">
      ${moods}
    </div>
    <p class="note" style="margin-top:26px;max-width:620px">${esc(c.moodsNote)}</p>
  </div>
</section>

<section class="sec alt" id="screens">
  <div class="wrap">
    <div class="sec-head">
      <h2 class="h-sec">${esc(c.shotsTitle)}</h2>
      <p class="lede">${esc(c.shotsLede)}</p>
    </div>
    <div class="strip">
      ${strip}
    </div>
  </div>
</section>

<section class="sec" id="features">
  <div class="wrap">
    <div class="sec-head">
      <h2 class="h-sec">${esc(c.featTitle)}</h2>
      <p class="lede">${esc(c.featLede)}</p>
    </div>
    <dl class="defs">
      ${defs}
    </dl>
  </div>
</section>

<section class="night" id="alarm">
  <div class="wrap night-grid">
    <div>
      <h2 class="h-sec">${esc(c.alarmTitle)}</h2>
      <p class="lede" style="margin-top:14px">${esc(c.alarmLede)}</p>
      <p class="note" style="margin-top:14px">${esc(c.alarmNote)}</p>
      <h3 class="note" style="margin-top:34px;font-weight:600">${esc(c.tonesLabel)}</h3>
      <div class="tones">
        ${tones}
      </div>
    </div>
    ${shot("alarm", lang, c.alarmShotAlt)}
  </div>
</section>

<section class="sec" id="privacy">
  <div class="wrap">
    <div class="sec-head" style="margin-bottom:0">
      <h2 class="h-sec">${esc(c.privTitle)}</h2>
      <p class="lede">${esc(c.privLede)}</p>
      <p style="margin-top:20px"><a href="${p.privacy}">${esc(c.privLink)}</a></p>
    </div>
  </div>
</section>

<section class="sec alt" id="faq">
  <div class="wrap">
    <div class="sec-head">
      <h2 class="h-sec">${esc(c.faqTitle)}</h2>
    </div>
    <div class="faq">
      ${faqs}
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="sec-head" style="margin-bottom:34px">
      <h2 class="h-sec">${esc(c.specTitle)}</h2>
    </div>
    <dl class="spec">
      ${specs}
    </dl>
  </div>
</section>

<section class="get">
  <div class="wrap">
    <h2 class="h-sec">${esc(c.getTitle)}</h2>
    <p class="lede">${esc(c.getLede)}</p>
    ${appStoreBadge(c)}
  </div>
</section>

</main>
`;

	return shell({
		lang,
		title: c.title,
		desc: c.desc,
		keywords: c.keywords,
		canonical: SITE + (lang === "en" ? "/en" : "/"),
		altKo: SITE + "/",
		altEn: SITE + "/en",
		body,
		jsonLd: [appJsonLd(lang), faqJsonLd(lang)],
	});
}

/* ── 문서 ─────────────────────────────────────────────────── */

function docShell(lang: Lang, title: string, updated: string, inner: string): string {
	const c = COPY[lang];
	const p = paths(lang);
	return `<main class="doc"><div class="wrap prose">
<h1>${esc(title)}</h1>
<p class="updated">${esc(updated)}</p>
${inner}
<p><a class="back" href="${p.home}">${esc(c.backHome)}</a></p>
</div></main>`;
}

export function renderPrivacy(lang: Lang): string {
	const c = COPY[lang];
	return shell({
		lang,
		title: `${c.privacyTitle} | ${APP_NAME}`,
		desc:
			lang === "ko"
				? "zeroPlayer 개인정보처리방침. 계정이 없고, 청취 기록과 프리셋은 기기 안에만 저장합니다."
				: "zeroPlayer privacy policy. No account, and listening history and presets stay on the device.",
		canonical: SITE + (lang === "en" ? "/en/privacy" : "/privacy"),
		altKo: SITE + "/privacy",
		altEn: SITE + "/en/privacy",
		body: docShell(lang, c.privacyTitle, c.privacyUpdated, lang === "ko" ? PRIVACY_KO : PRIVACY_EN),
	});
}

/**
 * 문의 문서의 `<h2>` 와 그 아래 문단을 뽑아 FAQPage 구조화 데이터를 만든다.
 *
 * 글을 두 벌 적지 않는다. 화면에 보이는 것과 기계가 읽는 것이 갈라지면 구글이
 * 구조화 데이터 위반으로 보고, 갈라진 줄도 모르게 된다. 그래서 같은 문자열에서 뽑는다.
 * 첫 `<h2>` 앞의 문단은 머리말이라 건너뛴다.
 */
function faqFromDoc(html: string, url: string): unknown | null {
	const parts = html.split(/<h2>/).slice(1);
	const qa = parts
		.map((chunk) => {
			const end = chunk.indexOf("</h2>");
			if (end < 0) return null;
			const q = stripTags(chunk.slice(0, end));
			const a = stripTags(chunk.slice(end + 5));
			return q && a ? { q, a } : null;
		})
		.filter((x): x is { q: string; a: string } => x !== null);
	if (!qa.length) return null;

	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		"@id": url + "#faq",
		mainEntity: qa.map((x) => ({
			"@type": "Question",
			name: x.q,
			acceptedAnswer: { "@type": "Answer", text: x.a },
		})),
	};
}

/** 태그를 걷어내고 엔터티를 되돌려 줄글 한 덩이로 만든다. */
function stripTags(html: string): string {
	return html
		.replace(/<[^>]+>/g, " ")
		.replace(/&rarr;/g, "→")
		.replace(/&nbsp;/g, " ")
		.replace(/&amp;/g, "&")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&quot;/g, '"')
		.replace(/\s+/g, " ")
		.trim();
}

export function renderSupport(lang: Lang): string {
	const c = COPY[lang];
	const doc = lang === "ko" ? SUPPORT_KO : SUPPORT_EN;
	const url = SITE + (lang === "en" ? "/en/support" : "/support");
	const faq = faqFromDoc(doc, url);
	return shell({
		lang,
		title: `${c.supportTitle} | ${APP_NAME}`,
		desc:
			lang === "ko"
				? "zeroPlayer 문의와 도움말. 소리가 나지 않거나 알람이 울리지 않을 때 먼저 확인할 내용입니다."
				: "zeroPlayer support. What to check when there is no sound or an alarm did not ring.",
		canonical: SITE + (lang === "en" ? "/en/support" : "/support"),
		altKo: SITE + "/support",
		altEn: SITE + "/en/support",
		body: docShell(lang, c.supportTitle, c.supportUpdated, doc),
		jsonLd: [faq].filter((x): x is unknown => x !== null),
	});
}
const PRIVACY_KO = `
<p>zeroPlayer는 계정을 만들지 않습니다. 이름, 이메일, 전화번호를 묻지 않고 로그인 화면도 없습니다.
이 문서는 그럼에도 앱과 서버 사이에 오가는 정보가 무엇인지 설명합니다.</p>

<h2>기기에만 저장하는 정보</h2>
<p>다음 정보는 모두 아이폰·아이패드 안에만 저장하고 서버로 보내지 않습니다. 앱을 삭제하면 함께 삭제됩니다.</p>
<ul>
  <li>프리셋: 이름, 아이콘, 지정한 방송국, 타이머 길이</li>
  <li>즐겨찾기</li>
  <li>청취 기록: 무엇을 언제 얼마나 들었는지, 어느 프리셋으로 시작했는지</li>
  <li>팟캐스트 재생 위치</li>
  <li>타이머 기본값 등 설정</li>
</ul>
<p>청취 기록에 맞춰 추천 순서를 다시 정하는 계산도 기기 안에서 합니다. 따라서 청취 기록을
서버로 보낼 필요가 없습니다. 기록은 설정 화면에서 언제든 지울 수 있습니다.</p>

<h2>서버로 보내는 정보</h2>
<p>방송국과 팟캐스트 목록은 개발자가 운영하는 서버(<code>ai.zerolive.co.kr</code>)가 제공합니다.
앱이 이 서버에 요청할 때 보내는 정보는 다음과 같습니다.</p>
<ul>
  <li>설치 식별자: 앱을 처음 열 때 만드는 무작위 UUID입니다. 기기 식별자가 아니며 Apple 계정과도
      관계가 없습니다. 앱을 삭제하고 다시 설치하면 새 값으로 바뀝니다. 알람 등록과 남용 차단에만 씁니다.</li>
  <li>앱 버전과 요청 조건(나라, 장르, 검색어 등)</li>
  <li>재생에 실패한 방송국 번호: 재생되지 않는 방송을 목록에서 제외하기 위해 보냅니다</li>
  <li><b>'그만 듣기'로 제외한 방송국 번호</b>: iOS 25 이하에서만 보냅니다. 이 버전에서는 알람에
      어떤 방송을 틀지 서버가 고르기 때문에, 기기에만 저장하면 제외한 방송이 아침 알람에 그대로 나옵니다.
      방송국 번호만 보내고 그 방송을 들었는지는 보내지 않습니다. iOS 26 이상에서는 앱이 직접 고르므로
      보내지 않으며, 알람 권한을 허용하는 즉시 <b>서버에 저장된 목록도 삭제합니다.</b></li>
  <li>모든 인터넷 요청에 포함되는 접속 IP: 서버 앞단(Cloudflare)이 일시적으로 기록합니다</li>
</ul>
<p>무엇을 얼마나 들었는지, 어떤 프리셋을 쓰는지는 보내지 않습니다.</p>

<h2>알람 사용 시</h2>
<p>알람이 울리는 방식은 iOS 버전에 따라 다르고, 서버에 저장되는 정보도 그에 따라 다릅니다.</p>
<ul>
  <li><b>iOS 26 이상</b>: 기기가 알람을 직접 등록하므로 서버는 관여하지 않습니다. 알람 권한을
      허용하는 즉시 앱이 <b>서버에 저장된 푸시 토큰을 삭제합니다.</b> 알람 시각에 서버로 보내는
      요청도 없습니다.</li>
  <li><b>iOS 25 이하</b>: Apple 푸시 알림 서비스(APNs)가 발급한 기기 토큰을 서버에 보관합니다. 정해진
      시각에 알림을 보내기 위한 것이며, 알람을 모두 끄거나 앱을 삭제하면 더 이상 쓰지 않습니다.
      알림에는 재생할 방송 이름만 들어가고, 누가 듣는지는 들어가지 않습니다.</li>
</ul>
<p>권한은 알람을 처음 켤 때만 요청합니다. 알람에 설정한 알람음과 음량은 기기 안에만 저장합니다.</p>

<h2>스트림 재생</h2>
<p>방송을 재생하면 앱이 해당 방송국 서버에 직접 연결합니다. 소리는 개발자 서버를 거치지 않습니다.
따라서 방송국 서버에는 접속 IP 같은 일반적인 접속 기록이 남습니다. 이 기록은 해당 방송국이
관리하며 개발자는 볼 수 없습니다.</p>

<h2>광고</h2>
<p>목록과 기록 화면에 Google AdMob 배너 광고가 나옵니다. 재생 화면, 미니 플레이어, 알람으로
열린 화면에는 광고가 없습니다. 광고를 봐야 쓸 수 있는 기능도 없습니다.</p>
<p>AdMob은 광고 선택과 성과 측정을 위해 기기의 광고 식별자와 대략적인 위치(나라 단위) 등의
정보를 쓸 수 있습니다. iOS는 앱이 추적용 식별자를 쓰기 전에 허용 여부를 묻습니다. 거부해도
앱의 모든 기능을 그대로 쓸 수 있으며, 맞춤 광고가 줄어들 뿐입니다.
자세한 내용은 <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">Google 파트너 사이트 정책</a>을 참고해 주세요.</p>

<h2>어린이</h2>
<p>이 앱은 만 14세 미만 어린이를 대상으로 만들지 않았으며, 나이를 묻거나 어린이 정보를 수집하지 않습니다.</p>

<h2>방침 변경</h2>
<p>이 문서를 고치면 맨 위 날짜를 바꾸고, 내용이 크게 달라지면 앱 안에서 알려 드립니다.</p>

<h2>문의</h2>
<p>궁금한 점이나 삭제 요청은 <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>로 보내 주세요.</p>
`;

const PRIVACY_EN = `
<p>zeroPlayer has no accounts. It never asks for a name, an email address or a phone number,
and there is no sign-in screen. This page describes what does travel, despite that.</p>

<h2>Stays on your device</h2>
<p>All of the following is stored on your iPhone or iPad and never sent to a server.
Deleting the app deletes it too.</p>
<ul>
  <li>Presets — name, icon, the station attached to it, timer length</li>
  <li>Favourites</li>
  <li>Listening history — what you played, when, for how long, and which preset started it</li>
  <li>Your position in a podcast episode</li>
  <li>Settings such as the default timer</li>
</ul>
<p>The reordering that adapts recommendations to your history is computed on the device as well,
so there is no reason for what you listen to to leave it. You can erase the history at any time
from the Settings tab.</p>

<h2>Sent to the server</h2>
<p>Station and podcast lists come from a server run by the developer
(<code>ai.zerolive.co.kr</code>). These are the only values that travel with a request.</p>
<ul>
  <li>An install identifier — a random UUID created the first time you open the app. It is not a
      device identifier and has nothing to do with your Apple account; reinstalling produces a new
      one. It is used only for alarm registration and abuse limits.</li>
  <li>The app version and the query you made (country, genre, search term and the like)</li>
  <li>The id of a station that failed to play, so dead stations can be removed from the list</li>
  <li><b>The ids of stations you removed with "Stop playing this"</b> — on iOS 25 and earlier only.
      On those versions the server decides what an alarm plays, so keeping the list on the device
      alone means a station you removed still wakes you. Only the ids travel, never whether you
      listened to them. iOS 26 and later never sends them, because the app itself decides, and
      granting alarm permission also <b>deletes the copy held on the server.</b></li>
  <li>The connecting IP address that comes with any internet request; the edge (Cloudflare) logs it
      briefly</li>
</ul>
<p>What you listened to, for how long, and which presets you use are not sent.</p>

<h2>When alarms are on</h2>
<p>How an alarm reaches you depends on the iOS version, and so does what the server keeps.</p>
<ul>
  <li><b>iOS 26 and later</b> — the device schedules the alarm itself, so the server has no part in
      it. The moment you grant alarm permission the app <b>deletes the push token it had stored on
      the server</b>, and nothing is sent to the server at alarm time.</li>
  <li><b>iOS 25 and earlier</b> — the device token issued by Apple Push Notification service is kept
      on the server so a notification can be delivered at the time you set. Turning all alarms off,
      or deleting the app, stops it being used. The notification carries only what to play (a station
      name), never anything about who is listening.</li>
</ul>
<p>Permission is requested only when you first turn an alarm on. The melody and volume you choose for
an alarm stay on the device.</p>

<h2>Stream playback</h2>
<p>When you play a station the app connects to that station's own server. Audio does not pass
through the developer's server. The station therefore records ordinary access information such as
your IP address. That log belongs to the station and the developer cannot see it.</p>

<h2>Advertising</h2>
<p>Google AdMob banners appear on the list and history screens. There are no ads on the playback
screen, the mini player, or the screen an alarm opens, and no feature is locked behind watching
an ad.</p>
<p>AdMob may use the device advertising identifier and coarse (country-level) location to select
ads and measure them. iOS asks for your permission before an app uses the tracking identifier, and
declining leaves every feature of the app working — the ads are simply less targeted. See
<a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">Google's partner sites policy</a> for details.</p>

<h2>Children</h2>
<p>This app is not directed at children under 14. It does not ask for an age and does not knowingly
collect information from children.</p>

<h2>Changes</h2>
<p>If this page changes, the date at the top is updated, and significant changes are announced
inside the app.</p>

<h2>Contact</h2>
<p>Questions, or a request to delete something, go to
<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p>
`;

const SUPPORT_KO = `
<p>아래에 해결 방법이 없으면 <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>로 보내 주세요.
사용하신 기기, iOS 버전, 방송국 이름을 함께 적어 주시면 더 빨리 확인할 수 있습니다.</p>

<h2>눌렀는데 소리가 나지 않습니다</h2>
<p>인터넷 라디오는 방송국 쪽 송출이 예고 없이 멈추는 경우가 많습니다. 앱은 15초 안에 소리가 나오지 않으면
실패로 판단해 알려 드리고, 이 사실을 서버에 보냅니다. 실패 신고가 여러 번 들어온 방송은 목록에서 제외됩니다.
다른 방송국에서도 같은 문제가 생기면 기기가 인터넷에 연결돼 있는지, 저전력 모드가 켜져 있지 않은지
확인해 주세요.</p>

<h2>화면을 끄면 재생이 끊깁니다</h2>
<p>설정 앱의 일반 → 백그라운드 앱 새로 고침과 저전력 모드를 확인해 주세요. 저전력 모드에서는
iOS가 네트워크 사용을 크게 제한합니다. 그래도 끊기면 어느 방송국인지 알려 주세요.
회선이 약한 방송국은 앱이 버퍼를 늘려도 재생이 끊길 수 있습니다.</p>

<h2>타이머가 끝나도 꺼지지 않습니다</h2>
<p>타이머는 프리셋마다 따로 설정합니다. 프리셋의 타이머를 0분으로 두면 자동으로 꺼지지 않습니다.
재생 화면의 자동 종료 버튼에서 지금 설정된 타이머와 남은 시간을 확인할 수 있습니다.</p>

<h2>곡 이름이 보이지 않습니다</h2>
<p>방송국이 곡 정보를 함께 보내는 경우에만 표시됩니다. 곡 정보를 보내지 않는 방송국도 많아서,
그럴 때는 채널 이름만 표시됩니다. 앱에서 해결할 수 없는 부분입니다.</p>

<h2>알람이 울리지 않습니다</h2>
<p><b>iOS 26 이상</b>이면 설정 → zeroPlayer에서 알람 권한이 켜져 있는지 확인해 주세요. 이 권한이 있으면
무음 모드와 집중 모드에서도 알람이 울립니다. 알람 화면은 뜨는데 소리가 작다면 알람 편집에서 음량을
올려 주세요. 기본 알람음을 고른 경우에는 기기의 벨소리 음량을 따릅니다.</p>
<p><b>iOS 25 이하</b>에서는 알림으로 오기 때문에 세 가지를 확인해 주세요. 알림 권한이 켜져 있는지,
무음 스위치가 켜져 있지 않은지, 벨소리 음량이 0이 아닌지입니다. iOS 알림은 무음 모드에서
소리를 내지 않습니다.</p>
<p>두 경우 모두 알람 소리는 한 번 울리면 끝납니다. 그래서 2분 간격으로 몇 번 더 울리도록 등록해 둡니다.
알람을 끄거나 앱을 열면 남은 알람도 함께 취소됩니다.</p>

<h2>알람에 마음에 들지 않는 방송이 나옵니다</h2>
<p>재생 화면에서 <b>그만 듣기</b>를 누르면 그 방송이 자동 선택에서 제외되고 바로 다음 순위 방송으로
넘어갑니다. 추천 목록, 프리셋, 알람에는 다시 나오지 않습니다. 탐색 탭에서는 계속 찾을 수 있고
직접 눌러 들을 수도 있습니다. 제외는 "앱이 방송을 고를 때만 빼 달라"는 뜻입니다.</p>
<p>따로 누르지 않아도 됩니다. 30초 안에 넘긴 방송은 다음부터 순위가 내려가고, 두 번 정도 넘기면
목록에서 제외됩니다.</p>
<p>되돌리려면 설정 탭의 <b>그만 듣는 방송</b>에서 하나씩 또는 한꺼번에 해제하면 됩니다.</p>

<h2>듣던 위치가 사라졌습니다</h2>
<p>팟캐스트 재생 위치는 기기에 저장합니다. 앱을 삭제했다가 다시 설치하면 함께 삭제됩니다.
라디오는 실시간 방송이라 재생 위치가 없습니다.</p>

<h2>청취 기록을 지우고 싶습니다</h2>
<p>설정 탭에서 청취 기록 지우기를 누르면 됩니다. 지운 기록은 되돌릴 수 없고 월간 리포트도 함께 비워집니다.
기록은 기기 안에만 저장돼 있으므로 개발자에게 따로 요청하지 않아도 됩니다.</p>
`;

const SUPPORT_EN = `
<p>If your problem is not below, write to <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.
Telling me the device, the iOS version and the station involved makes it much quicker to find.</p>

<h2>I tapped a station and there is no sound</h2>
<p>Internet radio stations go quiet fairly often at their end. If no audio arrives within 15
seconds the app treats it as a failure, tells you, and reports it to the server; stations with
enough reports drop out of the list. If it happens with every station, check that the device is
online and that Low Power Mode is off.</p>

<h2>Playback stops when the screen turns off</h2>
<p>Check Background App Refresh under Settings → General, and Low Power Mode, which makes iOS
restrict network use heavily. If it still stops, tell me which station — some have connections too
weak to survive even with a larger buffer.</p>

<h2>The timer runs out but playback continues</h2>
<p>Each preset carries its own timer, and a preset with the timer set to 0 minutes never stops.
The sleep-timer button on the playback screen shows the timer currently running and the time
left.</p>

<h2>No track title is shown</h2>
<p>The title appears only when the station sends it along with the audio. A fair number do not, and
then you see the station name alone. This is not something the app can fix.</p>

<h2>The alarm did not sound</h2>
<p>On <b>iOS 26 and later</b>, check that alarm permission is on under Settings &rarr; zeroPlayer.
With that permission the alarm rings through Silent mode and Focus. If the alarm screen appeared but
the sound was faint, raise the volume in the alarm editor — the default alarm sound follows the
device's ringer volume instead.</p>
<p>On <b>iOS 25 and earlier</b> it arrives as a notification, so check three things: notification
permission is on, the silent switch is not engaged, and the ringer volume is not at zero. iOS
notifications stay silent in silent mode.</p>
<p>Either way the alarm sound plays once, which is why a few more are scheduled two minutes apart.
Stopping the alarm, or opening the app, clears the rest.</p>

<h2>The alarm plays a station I dislike</h2>
<p>Press <b>Stop playing this</b> on the playback screen. That station leaves the automatic picks and
playback moves straight to the next one in rank, and it will not come back in the recommendation
list, the presets or the alarm. You can still find it in the Browse tab and play it by hand —
removing it means "leave this out when the app is choosing", not "delete it".</p>
<p>You do not have to press anything, though. A station you skip within 30 seconds drops down the
order next time, and about two skips take it out of the list.</p>
<p>To undo, open <b>Stations you stopped</b> under the Settings tab and restore them one at a time or
all at once.</p>

<h2>My position in an episode is gone</h2>
<p>Podcast positions are stored on the device, so deleting and reinstalling the app removes them.
Radio is live, so there is no position to keep.</p>

<h2>I want to erase my history</h2>
<p>Settings tab → Erase listening history. It cannot be undone and the monthly report is cleared
with it. The history only ever existed on your device, so there is nothing to request from me.</p>
`;
