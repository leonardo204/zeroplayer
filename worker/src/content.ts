/**
 * 랜딩과 정책 문서에 들어가는 글. 한국어가 기준이고 영어는 같은 내용을 옮긴 것이다.
 * 화면 구조는 render.ts, 스타일은 styles.ts 가 맡는다.
 *
 * 여기 적힌 숫자와 동작은 앱·서버 코드에서 확인한 값이다. 앱을 고치면 이 파일도 함께
 * 고친다. 출처를 옆에 적어 두었다.
 *
 *   프리셋 다섯 개와 타이머 값   Sources/Core/Persistence/Models/Preset.swift (defaults)
 *   타이머 선택값 15·30·45·60·90 Sources/Features/Player/SleepTimerSheet.swift
 *   페이드아웃 30초              Preset.defaults() 의 fadeOutSeconds
 *   되감기 15초·건너뛰기 30초    Sources/Core/Player/AudioPlayerService.swift
 *   재생 속도 1.0·1.2·1.5·2.0    같은 파일 rateChoices
 *   알람음 20곡                  Sources/Core/Notifications/AlarmSound.swift
 *   알람 2분 간격 4번            Sources/Core/Notifications/AlarmKitScheduler.swift
 *   방송국·팟캐스트 수           GET https://ai.zerolive.co.kr/zp/v1/health
 *   목록 갱신 6시간·점검 매시    server/wrangler.toml 의 crons
 *
 * 지상파 채널은 여기에 적지 않는다. 앱 안에서 따로 열어야 보이는 것이라, 소개 페이지에
 * 올려 두면 열지 않은 사람에게도 목록을 알리는 셈이 된다.
 */
export type Lang = "ko" | "en";

/** 상황 한 줄. 아이콘 키는 render.ts 의 GLYPH 와 맞춘다. */
export interface Mood {
	glyph: "moon" | "car" | "book" | "laptop" | "sunrise";
	name: string;
	desc: string;
	timer: string;
}
export interface Def {
	k: string;
	v: string;
	sub?: string;
}
export interface Shot {
	file: string;
	title: string;
	caption: string;
}
export interface Tone {
	name: string;
	by: string;
}
export interface Faq {
	q: string;
	a: string;
}
export interface Spec {
	k: string;
	v: string;
}

export interface Copy {
	htmlLang: string;
	title: string;
	desc: string;
	keywords: string;
	/** 공유 카드 그림의 대체 글. 그림을 못 받는 곳에서 이 문장이 대신 나간다. */
	ogImageAlt: string;

	navFeatures: string;
	navAlarm: string;
	navPrivacy: string;
	navFaq: string;
	navSupport: string;
	langSwitch: string;

	badgeAria: string;
	badgeSmall: string;
	badgeBig: string;

	heroTitle: string;
	heroLede: string;
	heroSpec: string[];
	heroShotAlt: string;

	moodsTitle: string;
	moodsLede: string;
	moods: Mood[];
	moodsNote: string;

	shotsTitle: string;
	shotsLede: string;
	shots: Shot[];

	featTitle: string;
	featLede: string;
	defs: Def[];

	alarmTitle: string;
	alarmLede: string;
	alarmNote: string;
	tonesLabel: string;
	tones: Tone[];
	alarmShotAlt: string;

	privTitle: string;
	privLede: string;
	privLink: string;

	specTitle: string;
	specs: Spec[];

	faqTitle: string;
	faqs: Faq[];

	getTitle: string;
	getLede: string;

	footerAbout: string;
	footerPrivacy: string;
	footerSupport: string;
	footerContact: string;
	footerMore: string;
	backHome: string;

	privacyTitle: string;
	privacyUpdated: string;
	supportTitle: string;
	supportUpdated: string;
}

const KO: Copy = {
	htmlLang: "ko",
	title: "zeroPlayer | 상황을 고르면 방송이 정해지는 라디오",
	desc:
		"취침·운전·공부·작업·기상 중 하나를 누르면 지금 시각에 맞는 인터넷 라디오나 팟캐스트가 바로 재생되고, 정해 둔 시간이 지나면 소리가 서서히 작아지며 꺼집니다. 아이폰·아이패드용 무료 앱입니다.",
	keywords:
		"인터넷 라디오,라디오 앱,팟캐스트,수면 타이머,취침 타이머,자동 종료,라디오 알람,클래식 알람음,아이폰 라디오,zeroPlayer",
	ogImageAlt:
		"zeroPlayer 화면 3개: 프리셋 목록, 재생 화면, 알람 화면",

	navFeatures: "기능",
	navAlarm: "알람",
	navPrivacy: "개인정보",
	navFaq: "자주 묻는 질문",
	navSupport: "문의",
	langSwitch: "English",

	badgeAria: "App Store에서 zeroPlayer 다운로드",
	badgeSmall: "Download on the",
	badgeBig: "App Store",

	heroTitle: "무엇을 들을지 고르지 않고,\n지금 하는 일만 고르면 됩니다",
	heroLede:
		"방송국이 5,000곳 가까이 되면 고르다 지쳐 앱을 닫게 됩니다. zeroPlayer는 방송을 고르는 단계를 없앴습니다. ‘취침’을 누르면 잔잔한 채널이 재생되고, 45분 뒤 소리가 서서히 작아지며 꺼집니다.",
	heroSpec: ["아이폰 · 아이패드", "iOS 17 이상", "무료", "한국어 · English"],
	heroShotAlt: "프리셋 화면. 취침·운전·공부·작업·기상 카드가 있습니다",

	moodsTitle: "기본으로 들어 있는 상황 5가지",
	moodsLede:
		"카드를 한 번 누르면 방송 선택, 재생, 타이머 설정이 한 번에 끝납니다. 방송국을 직접 지정해 둘 수도 있고, 매번 앱이 고르게 둘 수도 있습니다.",
	moods: [
		{ glyph: "moon", name: "취침", desc: "잔잔한 채널을 재생하고 소리를 서서히 줄이며 끝냅니다", timer: "45분" },
		{ glyph: "car", name: "운전", desc: "뉴스와 밝은 음악. 연결이 안정적인 방송을 먼저 고릅니다", timer: "타이머 없음" },
		{ glyph: "book", name: "공부", desc: "가사 없는 음악 위주로 고릅니다", timer: "90분" },
		{ glyph: "laptop", name: "작업", desc: "오래 틀어 두기 좋은 채널을 고릅니다", timer: "타이머 없음" },
		{ glyph: "sunrise", name: "기상", desc: "아침 뉴스와 밝은 채널을 고릅니다", timer: "30분" },
	],
	moodsNote:
		"같은 ‘취침’이라도 밤 11시와 새벽 3시에는 다른 방송이 나옵니다. 시각, 요일, 나라를 함께 보고 고르기 때문입니다. 청취 기록이 늘어날수록 순서가 내 취향에 맞춰집니다. 자주 듣는 방송은 위로 올라가고, 30초 안에 넘긴 방송은 아래로 내려갑니다. 이 계산은 기기 안에서 합니다.",

	shotsTitle: "화면",
	shotsLede: "실제 앱 화면입니다. 따로 꾸미거나 다시 그리지 않았습니다.",
	shots: [
		{
			file: "recommend",
			title: "추천",
			caption: "상황을 고르면 지금 시각에 맞는 목록이 나옵니다. 내 청취 기록 때문에 위로 올라온 방송에는 표시가 붙습니다.",
		},
		{
			file: "player",
			title: "재생",
			caption: "방송국이 곡 정보를 함께 보내면 곡 이름과 앨범 이미지가 나옵니다. 잠금화면과 제어 센터에도 같은 정보가 보입니다.",
		},
		{
			file: "timer",
			title: "자동 종료",
			caption: "15·30·45·60·90분 중에서 고르거나 직접 입력합니다. 남은 시간이 표시되고, 10분씩 연장할 수 있습니다.",
		},
	],

	featTitle: "재생 중에는 화면을 볼 필요가 없습니다",
	featLede: "라디오 앱에 꼭 필요한 기능만 담았습니다. 잠긴 기능도, 구독도 없습니다.",
	defs: [
		{
			k: "전 세계 인터넷 라디오",
			v: "나라, 장르, 언어로 찾거나 이름으로 검색합니다. 4,900여 개 방송국이 등록돼 있습니다.",
			sub: "응답하지 않는 방송은 서버가 매시간 점검해 목록에서 제외합니다. 같은 방송이 여러 개 등록돼 있으면 하나로 합쳐 보여 줍니다. 목록은 6시간마다 갱신됩니다.",
		},
		{
			k: "팟캐스트",
			v: "인기 순위와 검색을 지원하고, 200여 개 채널의 에피소드 1만 편 이상을 들을 수 있습니다.",
			sub: "진행 바, 15초 뒤로 가기, 30초 앞으로 가기, 1.0·1.2·1.5·2.0배속을 지원합니다. 앱을 다시 열어도 듣던 위치부터 이어서 재생합니다.",
		},
		{
			k: "자동 종료 타이머",
			v: "끝나기 전 30초 동안 소리가 서서히 작아집니다. 갑자기 끊기지 않습니다.",
			sub: "잠든 뒤에 방송이 밤새 켜져 있지 않습니다. 남은 시간을 10분씩 연장하거나 바로 취소할 수 있습니다.",
		},
		{
			k: "프리셋",
			v: "방송국, 타이머, 페이드아웃 설정을 하나로 묶고 이름과 아이콘을 붙입니다.",
			sub: "기본 프리셋 5개가 들어 있습니다. 그대로 써도 되고, 고치거나 새로 만들어도 됩니다.",
		},
		{
			k: "그만 듣기",
			v: "마음에 들지 않는 방송을 자동 선택에서 제외하면 바로 다음 순위 방송으로 넘어갑니다.",
			sub: "제외한 방송은 추천 목록, 프리셋, 알람에 다시 나오지 않습니다. 탐색 탭에서는 계속 찾을 수 있고, 설정에서 언제든 되돌릴 수 있습니다. 30초 안에 넘긴 방송은 따로 누르지 않아도 순위가 내려갑니다.",
		},
		{
			k: "청취 기록",
			v: "이번 달에 몇 시간을 들었고 어떤 방송을 가장 많이 들었는지 월간 리포트로 보여 줍니다.",
			sub: "이 기록은 기기 안에만 저장됩니다. 서버로 보내지 않고 광고에도 쓰지 않습니다. 설정에서 언제든 지울 수 있습니다.",
		},
		{
			k: "화면을 꺼도 계속 재생",
			v: "잠금화면과 제어 센터에서 일시정지하고 다시 재생할 수 있습니다.",
			sub: "전화를 받고 끊으면 재생이 이어집니다. 통화가 길어져 방송 연결이 끊겼으면 다시 연결합니다. 이어폰을 빼면 재생이 멈춥니다.",
		},
	],

	alarmTitle: "라디오로 깨워 주는 알람",
	alarmLede:
		"iOS 26 이상에서는 시스템 알람으로 등록됩니다. 무음 모드와 집중 모드에서도 울리고, 알람 화면에서 ‘방송 켜기’를 누르면 앱을 열지 않아도 방송이 시작됩니다. 알람을 놓치지 않도록 2분 간격으로 4번 울리고, 알람을 끄면 남은 알람도 함께 취소됩니다.",
	alarmNote:
		"iOS 25 이하에서는 정해 둔 시각에 알림이 오고, 알림을 누르면 방송이 시작됩니다. 이 경우 무음 모드를 해제해야 소리가 납니다.",
	tonesLabel: "알람음 20곡",
	tones: [
		{ name: "아침", by: "그리그" },
		{ name: "무반주 첼로 모음곡 1번", by: "바흐" },
		{ name: "터키 행진곡", by: "모차르트" },
		{ name: "카논", by: "파헬벨" },
		{ name: "환희의 송가", by: "베토벤" },
		{ name: "사계 ‘봄’", by: "비발디" },
		{ name: "놀람 교향곡", by: "하이든" },
		{ name: "사랑의 인사", by: "엘가" },
	],
	alarmShotAlt: "알람 화면. 시각, 요일, 알람음, 음량을 설정합니다",

	privTitle: "청취 기록은 기기 밖으로 나가지 않습니다",
	privLede:
		"계정도 로그인도 없습니다. 프리셋, 즐겨찾기, 청취 기록, 팟캐스트 재생 위치는 모두 기기 안에 저장됩니다. 서버는 방송국과 팟캐스트 목록만 제공합니다. 소리는 방송국 서버에서 바로 받아 오며 개발자 서버를 거치지 않습니다.",
	privLink: "개인정보처리방침 보기",

	specTitle: "사양",
	specs: [
		{ k: "기기", v: "아이폰, 아이패드" },
		{ k: "지원 버전", v: "iOS 17.0 이상 · iPadOS 17.0 이상" },
		{ k: "가격", v: "무료. 구독, 인앱 결제, 보상형 광고가 없습니다" },
		{ k: "광고", v: "목록과 기록 화면에 배너 광고가 있습니다. 재생 화면과 알람으로 열린 화면에는 없습니다" },
		{ k: "언어", v: "한국어, English" },
		{ k: "화면 테마", v: "시스템 설정을 따르거나 라이트·다크 중 하나로 고정" },
		{ k: "계정", v: "없음. 로그인 화면도 없습니다" },
		{ k: "버전", v: "2.1" },
	],

	faqTitle: "자주 묻는 질문",
	faqs: [
		{
			q: "무료인가요?",
			a: "무료입니다. 목록과 기록 화면에 배너 광고가 있고, 재생 화면과 알람으로 열린 화면에는 광고가 없습니다. 광고를 봐야 쓸 수 있는 기능도, 구독이나 인앱 결제도 없습니다.",
		},
		{
			q: "무음 모드에서도 알람이 울리나요?",
			a: "iOS 26 이상에서는 울립니다. 시스템 알람으로 등록되기 때문에 무음 모드와 집중 모드에서도 소리가 납니다. iOS 25 이하에서는 알림으로 오기 때문에 무음 모드에서는 소리가 나지 않습니다. 이 경우 무음 모드를 해제해 주세요.",
		},
		{
			q: "알람음을 고를 수 있나요?",
			a: "기본 알람음과 클래식 멜로디 20곡 중에서 고를 수 있습니다. 바흐 무반주 첼로 모음곡 1번, 그리그 ‘아침’, 모차르트 터키 행진곡 등이 있습니다. 저작권이 만료된 곡을 이 앱용으로 새로 녹음했습니다. 음량과 ‘점점 크게’도 알람마다 따로 설정합니다.",
		},
		{
			q: "자동 선택에 마음에 들지 않는 방송이 나옵니다",
			a: "재생 화면에서 ‘그만 듣기’를 누르면 그 방송이 제외되고 바로 다음 순위 방송으로 넘어갑니다. 추천 목록, 프리셋, 알람에는 다시 나오지 않고, 탐색 탭에서는 계속 찾을 수 있습니다. 따로 누르지 않아도 30초 안에 넘긴 방송은 다음부터 순위가 내려갑니다. 되돌리려면 설정 탭의 ‘그만 듣는 방송’에서 해제합니다.",
		},
		{
			q: "어떤 방송국을 들을 수 있나요?",
			a: "radio-browser에 등록된 전 세계 인터넷 라디오를 제공합니다. 현재 4,900여 개 방송국이 등록돼 있고, 나라, 장르, 언어로 좁혀 볼 수 있습니다. 응답하지 않는 방송은 매시간 점검해 제외하기 때문에, 눌렀는데 소리가 나지 않는 경우가 적습니다.",
		},
		{
			q: "화면을 끄면 재생이 멈추나요?",
			a: "계속 재생됩니다. 잠금화면과 제어 센터에 지금 재생 중인 채널과 곡 이름이 표시되고, 그곳에서 일시정지와 재생을 할 수 있습니다. 전화를 받고 끊으면 재생이 이어집니다.",
		},
		{
			q: "인터넷 없이 들을 수 있나요?",
			a: "들을 수 없습니다. 인터넷 라디오는 실시간으로 받는 방송이라 인터넷 연결이 필요합니다. 다만 방송국 목록은 기기에 저장해 두기 때문에 연결이 끊겨도 목록은 볼 수 있습니다.",
		},
		{
			q: "곡 이름이 보이지 않는 방송이 있습니다",
			a: "방송국이 곡 정보를 함께 보내는 경우에만 표시됩니다. 곡 정보를 보내지 않는 방송국도 많아서, 그럴 때는 채널 이름만 나옵니다. 앱에서 곡 정보를 따로 알아낼 방법은 없습니다.",
		},
		{
			q: "청취 기록이 서버로 전송되나요?",
			a: "전송되지 않습니다. 무엇을 얼마나 들었는지는 기기 안에만 저장되고, 청취 기록에 맞춰 추천 순서를 다시 정하는 계산도 기기에서 합니다. 서버로 보내는 정보는 앱을 처음 열 때 만드는 무작위 식별자, 앱 버전, 검색 조건, 재생에 실패한 방송국 번호뿐입니다.",
		},
	],

	getTitle: "오늘 밤 들을 방송부터 정해 두세요",
	getLede: "취침 프리셋을 한 번 눌러 두면 나머지는 앱이 알아서 합니다.",

	footerAbout: "개발자 소개",
	footerPrivacy: "개인정보처리방침",
	footerSupport: "문의",
	footerContact: "메일",
	footerMore: "같은 개발자가 만든 다른 서비스",
	backHome: "← 소개 페이지로 돌아가기",

	privacyTitle: "개인정보처리방침",
	privacyUpdated: "2026년 12월 10일",
	supportTitle: "문의와 도움말",
	supportUpdated: "2026년 12월 10일",
};

const EN: Copy = {
	htmlLang: "en",
	title: "zeroPlayer — pick the moment, the station follows",
	desc:
		"Tap one of five moments — sleep, driving, study, work, waking up — and a fitting internet radio station or podcast starts right away, then fades out and stops when your timer runs down. Free for iPhone and iPad.",
	keywords:
		"internet radio,radio app,podcast player,sleep timer,fade out,radio alarm,classical alarm sounds,iphone radio,zeroPlayer",
	ogImageAlt:
		"Three zeroPlayer screens — the preset list, the player and the alarm.",

	navFeatures: "Features",
	navAlarm: "Alarm",
	navPrivacy: "Privacy",
	navFaq: "FAQ",
	navSupport: "Support",
	langSwitch: "한국어",

	badgeAria: "Download zeroPlayer on the App Store",
	badgeSmall: "Download on the",
	badgeBig: "App Store",

	heroTitle: "Choose what you are doing,\nnot what to listen to",
	heroLede:
		"With close to five thousand stations on the list, the usual outcome is that you scroll, fail to decide, and close the app. zeroPlayer removes the choosing step. Tap Sleep and a quiet station starts, then fades out and stops 45 minutes later.",
	heroSpec: ["iPhone · iPad", "iOS 17 or later", "Free", "한국어 · English"],
	heroShotAlt: "The presets screen, showing cards for sleep, driving, study, work and waking up",

	moodsTitle: "Five moments are there from the start",
	moodsLede:
		"One tap on a card settles the station, starts playback and sets the timer. You can pin a station to a preset yourself, or leave it for the app to pick each time.",
	moods: [
		{ glyph: "moon", name: "Sleep", desc: "A quiet station, ended by a fade-out", timer: "45 min" },
		{ glyph: "car", name: "Driving", desc: "News and upbeat music, weighted towards connections that hold", timer: "no timer" },
		{ glyph: "book", name: "Study", desc: "Leans towards music without lyrics", timer: "90 min" },
		{ glyph: "laptop", name: "Work", desc: "Stations that hold up for hours", timer: "no timer" },
		{ glyph: "sunrise", name: "Wake up", desc: "Morning news and bright stations", timer: "30 min" },
	],
	moodsNote:
		"Sleep at 11pm and Sleep at 3am give you different stations, because the pick takes the hour, the weekday and your country into account. As listening adds up the order shifts towards you — stations you return to move up, ones you skipped inside thirty seconds move down. That reordering is computed on the device.",

	shotsTitle: "Screens",
	shotsLede: "Actual screenshots from the app, not mock-ups.",
	shots: [
		{
			file: "recommend",
			title: "For you",
			caption: "Pick a moment and the list is built for the current hour. Items pushed up by your own history are marked.",
		},
		{
			file: "player",
			title: "Playback",
			caption: "When a station sends track information, the title and cover art appear — on the lock screen and in Control Center too.",
		},
		{
			file: "timer",
			title: "Sleep timer",
			caption: "15, 30, 45, 60 or 90 minutes, or type your own. The remaining time shows, and you can add ten minutes at a time.",
		},
	],

	featTitle: "So you never look at the screen again while listening",
	featLede: "Only what a radio app really needs. Nothing locked, nothing to subscribe to.",
	defs: [
		{
			k: "Internet radio worldwide",
			v: "Browse by country, genre and language, or search by name. Around 4,900 stations are on the list.",
			sub: "Stations that stop responding are checked hourly and dropped, and where the same station appears several times it is folded into one entry. The list refreshes every six hours.",
		},
		{
			k: "Podcasts",
			v: "Charts and search, with more than ten thousand episodes across a couple of hundred shows.",
			sub: "Progress bar, skip back 15 seconds, skip forward 30, and 1.0×, 1.2×, 1.5× or 2.0× speed. Close the app and it picks up where you left off.",
		},
		{
			k: "Sleep timer",
			v: "The volume slides down over the last 30 seconds instead of cutting off.",
			sub: "Nothing is left playing all night after you fall asleep. You can add ten minutes to what is left, or cancel it on the spot.",
		},
		{
			k: "Presets",
			v: "A station, a timer and a fade-out saved together under a name and an icon.",
			sub: "Five are there when you first open the app. Use them as they are, change them, or make your own.",
		},
		{
			k: "Stop playing this",
			v: "Remove a station you dislike from the automatic picks and playback moves straight to the next one in rank.",
			sub: "Once removed it no longer turns up in recommendations, presets or alarms. You can still find it in the Browse tab, and restore it from Settings at any time. A station you skip within 30 seconds also drops down the order without you pressing anything.",
		},
		{
			k: "Listening history",
			v: "A monthly report of how many hours you listened and what you played most.",
			sub: "It stays on the device. It is never sent to a server and never used for advertising. You can erase it from Settings at any time.",
		},
		{
			k: "Keeps playing with the screen off",
			v: "Pause and resume from the lock screen and Control Center.",
			sub: "After a phone call playback continues. If the call ran long enough to drop the stream, the connection is opened again. Unplugging headphones stops playback.",
		},
	],

	alarmTitle: "Wake up to the radio",
	alarmLede:
		"On iOS 26 and later it is scheduled as a system alarm. It rings through Silent mode and Focus, and tapping “Play radio” on the alarm screen starts the station without opening the app. So you don't sleep through it, the alarm is set four times two minutes apart; stopping it clears the rest.",
	alarmNote:
		"On iOS 25 and earlier a notification arrives at the time you set and tapping it starts the station. Silent mode has to be off for that one to make a sound.",
	tonesLabel: "Twenty alarm melodies",
	tones: [
		{ name: "Morning Mood", by: "Grieg" },
		{ name: "Cello Suite No. 1", by: "Bach" },
		{ name: "Turkish March", by: "Mozart" },
		{ name: "Canon", by: "Pachelbel" },
		{ name: "Ode to Joy", by: "Beethoven" },
		{ name: "Spring", by: "Vivaldi" },
		{ name: "Surprise Symphony", by: "Haydn" },
		{ name: "Salut d’Amour", by: "Elgar" },
	],
	alarmShotAlt: "The alarm screen, setting a time, the weekdays, the melody and its volume",

	privTitle: "What you listen to never leaves your device",
	privLede:
		"No account, no sign-in. Presets, favourites, listening history and your position in a podcast are all stored on the device. The server only supplies station and podcast lists; the audio comes straight from the broadcaster and never passes through the developer's server.",
	privLink: "Read the privacy policy",

	specTitle: "Details",
	specs: [
		{ k: "Devices", v: "iPhone, iPad" },
		{ k: "Requires", v: "iOS 17.0 or later · iPadOS 17.0 or later" },
		{ k: "Price", v: "Free. No subscription, no in-app purchase, no rewarded ads" },
		{ k: "Ads", v: "Banners on list and history screens. None on playback, none on a screen an alarm opened" },
		{ k: "Languages", v: "Korean, English" },
		{ k: "Appearance", v: "Follows the system, or pinned to light or dark" },
		{ k: "Account", v: "None. There is no sign-in screen" },
		{ k: "Version", v: "2.1" },
	],

	faqTitle: "Questions people ask",
	faqs: [
		{
			q: "Is it free?",
			a: "Yes. There are banner ads on the list and history screens, and none on the playback screen or on the screen an alarm opens. No feature is locked behind watching an ad, and there is no subscription or in-app purchase.",
		},
		{
			q: "Will the alarm sound in Silent mode?",
			a: "On iOS 26 and later, yes — it is scheduled as a system alarm, so it breaks through the silent switch and Focus. On iOS 25 and earlier it arrives as a notification, which follows Silent mode, so you need to turn Silent off for that one.",
		},
		{
			q: "Can I choose the alarm sound?",
			a: "You pick between the default alarm sound and twenty classical melodies — Bach's Cello Suite No. 1, Grieg's Morning Mood, Mozart's Turkish March and others. The compositions are in the public domain and the recordings were made for this app. Volume and a gradual fade-in are set per alarm.",
		},
		{
			q: "The automatic picks keep giving me a station I dislike",
			a: "Press \u201cStop playing this\u201d on the playback screen. That station leaves the picks and playback moves straight to the next one in rank; it will not come back in recommendations, presets or alarms, though you can still find it in the Browse tab. You do not have to press anything either — a station you skip within 30 seconds drops down the order next time. To undo, open \u201cStations you stopped\u201d under Settings.",
		},
		{
			q: "Which stations are available?",
			a: "Internet radio stations registered with radio-browser. Around 4,900 are on the list right now, and you can narrow by country, genre and language. Stations that stop responding are checked hourly and removed, so fewer taps end in silence.",
		},
		{
			q: "Does it stop when the screen turns off?",
			a: "No. The current station and track title appear on the lock screen and in Control Center, and you can pause and resume from there. After a phone call playback continues.",
		},
		{
			q: "Can I listen offline?",
			a: "Not listen, no. Internet radio is sound received in real time, so it needs a connection. Station lists are cached on the device, though, so the list still appears when you are offline.",
		},
		{
			q: "Some stations show no track title",
			a: "The title only appears when the station sends it along with the audio. A fair number do not, and then you see the station name alone. There is nothing the app can do to find it.",
		},
		{
			q: "Does my listening go to a server?",
			a: "No. What you played and for how long stays on the device, and the reordering that adapts recommendations to your history is computed there too. What does go to the server is a random identifier created when you first open the app, the app version, the query, and the id of a station that failed to play.",
		},
	],

	getTitle: "Start by deciding tonight's listening",
	getLede: "Set the Sleep preset once and the app handles the rest.",

	footerAbout: "About the developer",
	footerPrivacy: "Privacy Policy",
	footerSupport: "Support",
	footerContact: "Email",
	footerMore: "Other things by the same person",
	backHome: "← Back to the overview",

	privacyTitle: "Privacy Policy",
	privacyUpdated: "28 September 2026",
	supportTitle: "Support",
	supportUpdated: "28 September 2026",
};

export const COPY: Record<Lang, Copy> = { ko: KO, en: EN };
