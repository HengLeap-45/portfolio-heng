/* portfolio-site.js: page router, pages, interactions and effects.
   Loaded by portfolio-site.html after Bootstrap. */
/* ==================== DATA ==================== */
const PROJECTS = [
	{
		id: "responsive",
		title: "Responsive websites",
		cat: "web",
		year: 2026,
		cover: "./assets/cover-responsive.jpg",
		banner: "./assets/banner-responsive.jpg",
		tag: "Web design",
		color: "linear-gradient(135deg,#3DB5FF,#7B5CFF)",
		summary:
			"Clean, user-friendly websites built with HTML, CSS, Tailwind CSS and Bootstrap.",
		challenge:
			"Make each page clear and easy to use on both phones and computers.",
		approach:
			"I designed the page layouts, navigation, cards and buttons, then built them with HTML, CSS, Tailwind CSS and Bootstrap.",
		result:
			"Pages that adapt to different screen sizes and keep a consistent layout.",
		stack: ["HTML", "CSS", "Tailwind CSS", "Bootstrap"],
		stats: [
			["4", "Core tools"],
			["Figma", "Planned first"],
			["GitHub", "Shared code"],
		],
	},
	{
		id: "figma",
		title: "Figma page prototypes",
		cat: "product",
		year: 2026,
		cover: "./assets/cover-figma.jpg",
		tag: "UI design",
		color: "linear-gradient(135deg,#FF6B4A,#FFC53D)",
		summary:
			"Page layouts, navigation, cards and buttons planned in Figma before any code is written.",
		challenge:
			"Plan a clear page structure before writing code, so the final pages are easy to follow.",
		approach:
			"I created page layouts with navigation, cards, buttons and responsive design concepts in Figma.",
		result: "A visual plan that guided how each page was coded.",
		stack: ["Figma", "Layouts", "Prototyping"],
		stats: [
			["Figma", "Design tool"],
			["3+", "Page concepts"],
			["1", "Clear plan"],
		],
	},
	{
		id: "interactive",
		title: "Interactive web features",
		cat: "web",
		year: 2025,
		cover: "./assets/cover-interactive.jpg",
		tag: "JavaScript",
		color: "linear-gradient(135deg,#22C49A,#3DB5FF)",
		summary: "Basic JavaScript added so pages respond to what the user does.",
		challenge: "Make static pages more useful and engaging for visitors.",
		approach:
			"I added basic interactive features with JavaScript to improve how each page works and feels to use.",
		result: "Pages that respond to user actions.",
		stack: ["JavaScript", "Interaction", "User experience"],
		stats: [
			["JS", "Core language"],
			["UX", "Focus"],
			["1", "Project set"],
		],
	},
];
const SERVICES = [
	{
		icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>`,
		color: "var(--coral)",
		title: "Web design",
		text: "Clean layouts and user-friendly interfaces for websites.",
		items: [
			"Page layouts and navigation",
			"Cards, buttons and responsive design",
			"Figma prototypes",
		],
		price: "Ask for a quote",
	},
	{
		icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 18l6-6-6-6"/><path d="M8 6l-6 6 6 6"/></svg>`,
		color: "var(--violet)",
		title: "Front-end development",
		text: "Responsive pages built with HTML, CSS, Tailwind CSS and Bootstrap, plus basic JavaScript.",
		items: [
			"HTML, CSS and Tailwind CSS",
			"Bootstrap components",
			"Basic JavaScript interactions",
		],
		price: "Ask for a quote",
	},
	{
		icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3v18" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>`,
		color: "var(--sun)",
		title: "Design support",
		text: "Posters and simple graphics made with Photoshop and Figma.",
		items: [
			"Poster design in Photoshop",
			"Figma layouts",
			"Simple visual graphics",
		],
		price: "Ask for a quote",
	},
];
const POSTS = [
	{
		id: "p1",
		cat: "Web",
		color: "var(--violet)",
		title: "Building responsive layouts with Tailwind CSS",
		read: 4,
		body: "Utility classes help me keep spacing and layouts consistent across phone and desktop screens. I start with the smallest screen, then add larger layouts step by step, checking each page as I go.",
	},
	{
		id: "p2",
		cat: "Design",
		color: "var(--coral)",
		title: "From a Figma sketch to a working page",
		read: 5,
		body: "I plan the page structure, navigation, cards and buttons in Figma first. Having a clear layout before writing HTML makes the coding faster and the final page easier to follow.",
	},
	{
		id: "p3",
		cat: "Tools",
		color: "var(--mint)",
		title: "Sharing project code with a team on GitHub",
		read: 3,
		body: "GitHub keeps project files organised and makes it easy to share code with classmates. Small, clear commits and short notes about each change help the whole team stay on track.",
	},
];
const TESTIMONIALS = [
	{
		q: "I enjoy learning new technologies, creating user-friendly websites, and working with others on projects.",
		n: "Tha Leapheng",
		r: "Management Information System student",
		c: "var(--coral)",
	},
	{
		q: "I want every page I build to be clear, responsive and easy to use on phones and computers.",
		n: "Tha Leapheng",
		r: "Web designer and front-end developer",
		c: "var(--violet)",
	},
	{
		q: "I keep learning: HTML, CSS, Tailwind CSS, Bootstrap, JavaScript, Python and Figma.",
		n: "Tha Leapheng",
		r: "Always learning",
		c: "var(--mint)",
	},
];
const PLANS = [
	{
		name: "Starter",
		desc: "A single responsive page or a small landing page.",
		project: null,
		retainer: null,
		feats: [
			"Responsive layout",
			"HTML, CSS and Tailwind CSS",
			"Basic JavaScript where needed",
		],
		featured: false,
	},
	{
		name: "Full site",
		desc: "Several linked pages with navigation and components.",
		project: null,
		retainer: null,
		feats: [
			"Multiple pages",
			"Bootstrap components",
			"Figma layout plan first",
		],
		featured: true,
	},
	{
		name: "Design support",
		desc: "Posters, simple graphics and interface layouts.",
		project: null,
		retainer: null,
		feats: [
			"Poster design in Photoshop",
			"Figma layouts",
			"Revisions agreed in advance",
		],
		featured: false,
	},
];
const FAQS = [
	[
		"How do I ask for a quote?",
		"Send me a message on the Contact page or email heng334466@gmail.com. Include a short description, your deadline and any examples you like.",
	],
	[
		"Which tools do you use?",
		"HTML, CSS, Tailwind CSS, Bootstrap, basic JavaScript, Figma, Photoshop, GitHub and Python.",
	],
	[
		"Can you work with a team?",
		"Yes. I have worked with classmates on web projects, shared code on GitHub and given feedback on designs.",
	],
	[
		"Who owns the final work?",
		"Ownership and how the work may be used are agreed in writing before a project starts.",
	],
];
const TEAM = [
	{
		name: "Tha Leapheng",
		role: "Web designer and front-end developer",
		photo: "./assets/profile.png",
		ini: "TL",
	},
];
const TIMELINE = [
	[
		"Now",
		"Bachelor of MIS, SETECH Institute",
		"Year 1. Developing skills in web development, programming and IT.",
		"var(--violet)",
	],
	[
		"03/2026 – 06/2026",
		"Short Course (C1), NTTI Institute",
		"Design with Photoshop.",
		"var(--mint)",
	],
	[
		"05/2025 – 08/2026",
		"Short Course (Pre-university), ISTAD Institute",
		"Web design.",
		"var(--coral)",
	],
];
const SKILLS = [
	"HTML",
	"CSS",
	"Tailwind CSS",
	"Bootstrap",
	"Basic JavaScript",
	"Python",
	"Figma",
	"Photoshop",
	"GitHub",
	"Microsoft Office",
	"AI tools",
	"Khmer and English typing",
];
const SLOTS = ["10:00", "11:00", "13:00", "14:30", "16:00"];

/* ==================== CERTIFICATES ==================== */
// Add one object per certificate. Put each scan or photo in your assets folder
// and set its path in "image". If the image is missing, the title shows instead.
const CERTIFICATES = [
	{
		id: "photoshop",
		title: "Design with Photoshop",
		about: "Completed at NTTI Institute from March to June 2026. The course covered design work in Photoshop, including image editing and poster layouts.",
		issuer: "NTTI Institute",
		type: "Short course (C1)",
		date: "03/2026 – 06/2026",
		image: "./assets/cert-photoshop.jpg",
		color: "var(--coral)",
		summary: "Photo editing and design skills using Photoshop.",
	},
	{
		id: "web-design",
		title: "Web Design",
		about: "Completed at ISTAD Institute between May 2025 and August 2026. The course covered the basics of designing websites.",
		issuer: "ISTAD Institute",
		type: "Short course (Pre-university)",
		date: "05/2025 – 08/2026",
		image: "./assets/cert-web-design.jpg",
		color: "var(--violet)",
		summary: "Web design fundamentals for building responsive pages.",
	},
];

function certSection() {
	return `
  <section class="section pt-0" id="certificates">
    <div class="wrap">
      <div class="reveal mb-10"><span class="eyebrow text-on-accent" style="background:var(--sky)">Certificates</span><h2 class="font-display h-lg mt-4">Courses and certificates</h2><a href="#/certificates" class="mt-4 inline-block font-semibold no-underline" style="color:var(--link)">View all certificates →</a><span class="draw-line"></span></div>
      <div class="grid gap-5 md:grid-cols-2">
        ${CERTIFICATES.map(
					(c) => `
        <article class="reveal card-tilt flex flex-col overflow-hidden rounded-3xl border border-line bg-surface">
          <button type="button" class="group relative block aspect-[4/3] w-full overflow-hidden p-0" style="background:${c.color}" data-lightbox="${c.image}" data-lightbox-title="${c.title}, ${c.issuer}" aria-label="View ${c.title} certificate larger">
            <span class="absolute inset-0 grid place-items-center p-6 text-center font-display text-2xl font-bold text-white" aria-hidden="true">${c.title}</span>
            <img src="${c.image}" alt="" loading="lazy" class="img-fade absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" onerror="this.style.display='none'">
          </button>
          <div class="flex flex-1 flex-col gap-2 p-6">
            <span class="text-xs font-bold uppercase tracking-widest" style="color:${c.color}">${c.type} · ${c.date}</span>
            <h3 class="font-display text-2xl font-bold">${c.title}</h3>
            <p class="text-soft">${c.issuer}. ${c.summary}</p>
            <span class="mt-auto pt-2 font-semibold" style="color:var(--link)">Tap the image to view it larger</span>
          </div>
        </article>`,
				).join("")}
      </div>
    </div>
  </section>`;
}

/* ==================== HELPERS ==================== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = (n) => "$" + n.toLocaleString();
const purpose = (label, text) =>
	`<div class="purpose"><span class="font-bold text-ink">${label}</span><span>${text}</span></div>`;
const pageHead = (kicker, title, color, text, label, purposeText) => `
  <section class="section pb-6">
    <div class="wrap">
      <div class="mb-6">${purpose(label, purposeText)}</div>
      <span class="eyebrow mb-5" style="background:${color};color:#fff">${kicker}</span>
      <h1 class="font-display h-xl mt-4">${title}</h1>
      <p class="mt-6 max-w-[52ch] text-[clamp(1.1rem,2vw,1.35rem)] text-soft">${text}</p>
    </div>
  </section>`;
const card = (inner, extra = "") =>
	`<div class="reveal rounded-3xl border border-line bg-surface p-7 card-tilt ${extra}">${inner}</div>`;

/* ==================== PAGES ==================== */
const PAGES = {
	home() {
		return `
    <section class="section relative overflow-hidden pb-14 pt-14 md:pt-24">
      <div data-speed="0.15" class="blob-drift absolute -right-24 -top-32 h-[380px] w-[380px] rounded-full opacity-50" style="background:var(--pink);filter:blur(60px)" aria-hidden="true"></div>
      <div data-speed="-0.08" class="blob-drift absolute -bottom-24 -left-16 h-[300px] w-[300px] rounded-full opacity-50" style="background:var(--sun);filter:blur(60px)" aria-hidden="true"></div>
      <div class="wrap relative grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <div class="mb-6">${purpose("Purpose", "Introduce me and send you to the right page.")}</div>
          <span class="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold"><span class="h-2.5 w-2.5 rounded-full" style="background:var(--mint)"></span>Open to web design projects</span>
          <h1 class="font-display h-xl mt-6 hero-title">Clean sites people <span class="grad-text" style="background:linear-gradient(90deg,var(--coral),var(--pink),var(--violet));-webkit-background-clip:text;background-clip:text;color:transparent">enjoy</span> using.</h1>
          <p class="mt-5 font-display text-2xl font-semibold">I'm a <span id="typer" style="color:var(--coral)"></span><span class="motion-safe:animate-pulse" style="color:var(--coral)">|</span></p>
          <p class="mt-5 max-w-[36ch] text-[clamp(1.1rem,2vw,1.35rem)] text-soft">I'm Tha Leapheng, a Management Information System student in Phnom Penh. I build clean, responsive websites with HTML, CSS, Tailwind CSS and Bootstrap.</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <a href="#/work" class="btn-pill bg-ink text-bg">View selected work →</a>
            <a href="#/contact" class="btn-pill border-2 border-ink text-ink">Start a project</a>
            <a href="#/contact" data-cv class="btn-pill text-on-accent" style="background:var(--sun)">Download CV ↓</a>
          </div>
        </div>
        <div class="relative mx-auto w-full max-w-[460px]">
          <button type="button" class="motion-safe:animate-float group block w-full overflow-hidden rounded-[40px] p-0" style="box-shadow:0 30px 60px -20px var(--violet)" data-lightbox="./assets/profile.png" data-lightbox-title="Design illustration" aria-label="View hero image larger"><img src="./assets/profile.png" alt="Portrait of Tha Leapheng" width="1024" height="1024" class="img-fade block aspect-square w-full object-cover transition duration-500 group-hover:scale-[1.03]"></button>
          <div class="absolute -left-4 top-[8%] -rotate-6 rounded-[18px] px-4 py-3 text-sm font-bold text-on-accent shadow-xl" style="background:var(--sun)">Phnom Penh, Cambodia</div>
          <div class="absolute -right-3 bottom-[10%] rotate-[5deg] rounded-[18px] px-4 py-3 text-sm font-bold text-on-accent shadow-xl" style="background:var(--mint)">Web design student</div>
        </div>
      </div>
    </section>

    <div class="-rotate-[1.2deg] overflow-hidden bg-ink py-4 text-bg">
      <div class="motion-safe:animate-slide flex w-max gap-10 font-display text-[clamp(1.4rem,3vw,2.2rem)] font-bold">
        <span class="flex gap-10 whitespace-nowrap">Web design ✦ Front-end development ✦ Figma ✦ Photoshop ✦ JavaScript ✦</span>
        <span class="flex gap-10 whitespace-nowrap" aria-hidden="true">Web design ✦ Front-end development ✦ Figma ✦ Photoshop ✦ JavaScript ✦</span>
      </div>
    </div>

    <section class="section pt-12 pb-4" aria-label="Current status">
      <div class="wrap grid gap-4 md:grid-cols-[1.25fr_1fr_1fr] md:grid-rows-2 md:h-[400px]">
        <!-- Big tile: what I am working on now -->
        <a href="#/about" class="reveal card-tilt group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[28px] p-8 text-white no-underline md:row-span-2 md:min-h-0" style="background:linear-gradient(135deg,var(--coral) 0%,var(--pink) 55%,var(--violet) 100%)">
          <span class="shine pointer-events-none absolute inset-0 rounded-[28px]" aria-hidden="true"></span>
          <span class="inline-flex w-fit items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-widest text-on-light"><span class="h-2 w-2 rounded-full bg-mint"></span>Now working on</span>
          <svg class="motion-safe:animate-float absolute right-8 top-6 hidden h-40 w-44 md:block" viewBox="0 0 180 150" aria-hidden="true">
            <rect x="18" y="26" width="132" height="84" rx="8" fill="#2A2740"/>
            <rect x="10" y="110" width="148" height="10" rx="4" fill="#C9C6D6"/>
            <rect x="32" y="40" width="60" height="6" rx="3" fill="#7B5CFF"/>
            <rect x="32" y="54" width="90" height="6" rx="3" fill="#FF6B4A"/>
            <rect x="32" y="68" width="74" height="6" rx="3" fill="#3DB5FF"/>
            <rect x="32" y="82" width="50" height="6" rx="3" fill="#FFC53D"/>
            <rect x="104" y="58" width="48" height="48" rx="12" fill="#FFFFFF" fill-opacity=".92"/>
            <path d="M128 66c-6 0-7 3-7 5v4h8v2h-11c-3 0-5 2-5 6s2 6 5 6h3v-4c0-3 2-5 5-5h7c2 0 4-2 4-4v-4c0-2-2-4-4-4z" fill="#3DB5FF"/>
            <path d="M129 93c6 0 7-3 7-5v-4h-8v-2h11c3 0 5-2 5-6s-2-6-5-6h-3v4c0 3-2 5-5 5h-7c-2 0-4 2-4 4v4c0 2 2 4 4 4z" fill="#FFC53D"/>
          </svg>
          <span class="relative">
            <span class="block font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">Learning Python and new web projects</span>
            <span class="mt-5 inline-flex items-center gap-3 text-base font-medium"><span class="grid h-10 w-10 place-items-center rounded-full bg-white text-on-light transition group-hover:translate-x-1">→</span>Keep Learning</span>
          </span>
        </a>

        <!-- Open to -->
        <a href="#/contact" class="reveal card-tilt group relative flex min-h-[170px] flex-col justify-between overflow-hidden rounded-[28px] p-6 text-ink no-underline" style="background:linear-gradient(135deg,#FFD36B,#FFC53D)">
          <span class="inline-flex w-fit rounded-full bg-white/70 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-on-light">Open to</span>
          <svg class="absolute right-5 top-14 h-14 w-20 opacity-90" viewBox="0 0 80 56" aria-hidden="true"><circle cx="40" cy="16" r="10" fill="#FFFFFF"/><path d="M22 52c0-11 8-18 18-18s18 7 18 18z" fill="#FFFFFF"/><circle cx="14" cy="22" r="7" fill="#FFFFFF" fill-opacity=".7"/><circle cx="66" cy="22" r="7" fill="#FFFFFF" fill-opacity=".7"/></svg>
          <span class="font-display text-xl font-bold leading-tight md:text-2xl">Web design projects and teamwork</span>
        </a>

        <!-- Based in -->
        <a href="#/about" class="reveal card-tilt group relative flex min-h-[170px] flex-col justify-between overflow-hidden rounded-[28px] p-6 text-white no-underline" style="background:linear-gradient(135deg,var(--violet),#9B7BFF)">
          <span class="inline-flex w-fit rounded-full bg-white/25 px-3 py-1.5 text-xs font-bold uppercase tracking-widest">Based in</span>
          <svg class="absolute bottom-0 right-4 h-24 w-28 opacity-30" viewBox="0 0 110 96" aria-hidden="true" fill="#FFFFFF"><rect x="10" y="78" width="90" height="18"/><rect x="30" y="56" width="50" height="22"/><rect x="44" y="30" width="22" height="26"/><polygon points="55,4 60,18 50,18"/><rect x="18" y="62" width="8" height="16"/><rect x="84" y="62" width="8" height="16"/></svg>
          <span class="font-display text-xl font-bold leading-tight md:text-2xl">Phnom Penh, Cambodia</span>
        </a>

        <!-- Latest note -->
        <a href="#/blog" class="reveal card-tilt group relative flex min-h-[170px] flex-col justify-between overflow-hidden rounded-[28px] border border-line bg-surface p-6 text-ink no-underline">
          <span class="inline-flex w-fit rounded-full bg-bg px-3 py-1.5 text-xs font-bold uppercase tracking-widest">Latest note</span>
          <svg class="absolute right-5 top-14 h-12 w-20" viewBox="0 0 80 40" aria-hidden="true"><path d="M10 20c5-9 10-9 15 0 5 9 10 9 15 0 5-9 10-9 15 0 5 9 10 9 15 0" stroke="#38BDF8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M10 32c5-9 10-9 15 0 5 9 10 9 15 0 5-9 10-9 15 0" stroke="#38BDF8" stroke-width="5" fill="none" stroke-linecap="round" stroke-opacity=".6" transform="translate(8,0)"/></svg>
          <span class="font-display text-xl font-bold leading-tight md:text-2xl">Building responsive layouts with Tailwind CSS</span>
        </a>

        <!-- Pricing / services -->
        <a href="#/services" class="reveal card-tilt group relative flex min-h-[170px] flex-col justify-between overflow-hidden rounded-[28px] p-6 text-ink no-underline" style="background:linear-gradient(135deg,#7FF0C0,#4FDFA8)">
          <span class="inline-flex w-fit rounded-full bg-white/60 px-3 py-1.5 text-xs font-bold uppercase tracking-widest">Services</span>
          <span class="flex items-end justify-between gap-4"><span class="font-display text-xl font-bold leading-tight md:text-2xl">View my services</span><span class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/70 text-on-light text-xl transition group-hover:translate-x-1">→</span></span>
        </a>
      </div>
    </section>

    <section class="section pb-10">
      <div class="wrap reveal grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div class="rounded-3xl p-7 text-white" style="background:var(--coral)"><b class="block font-display text-5xl font-bold" data-count="3">0</b><span>Student projects</span></div>
        <div class="rounded-3xl p-7 text-white" style="background:var(--violet)"><b class="block font-display text-5xl font-bold" data-count="5">0</b><span>Core front-end tools</span></div>
        <div class="rounded-3xl p-7 text-on-accent" style="background:var(--mint)"><b class="block font-display text-5xl font-bold" data-count="3">0</b><span>Education programs</span></div>
        <div class="rounded-3xl p-7 text-white" style="background:var(--pink)"><b class="block font-display text-5xl font-bold" data-count="5">0</b><span>Design and coding tools</span></div>
      </div>
    </section>

    <section class="section pt-0">
      <div class="wrap">
        <div class="reveal mb-10 flex flex-wrap items-end justify-between gap-6">
          <div><span class="eyebrow text-on-accent" style="background:var(--coral)">Selected work</span><h2 class="font-display h-lg mt-4">Featured projects</h2><span class="draw-line"></span></div>
          <a href="#/work" class="btn-pill border-2 border-ink text-ink">All projects →</a>
        </div>
        <div class="grid gap-5 md:grid-cols-3">
          ${PROJECTS.slice(0, 3)
						.map(
							(p) => `
            <a href="#/work/${p.id}" class="reveal card-tilt flex min-h-[340px] flex-col justify-between rounded-[24px] p-7 text-white no-underline" style="background:${p.color}">
              <img src="${p.cover}" alt="" loading="lazy" class="img-fade mb-4 aspect-[4/5] w-full rounded-2xl object-cover">
              <span class="self-start rounded-full bg-white/25 px-3 py-1 text-sm font-semibold">${p.tag} · ${p.year}</span>
              <span class="font-display text-4xl font-bold tracking-tight">${p.title}</span>
            </a>`,
						)
						.join("")}
        </div>
      </div>
    </section>

    <section class="section pt-0">
      <div class="wrap">
        <div class="reveal mb-10"><span class="eyebrow" style="background:var(--mint);color:#06281F">What I do</span><h2 class="font-display h-lg mt-4">Services at a glance</h2><span class="draw-line"></span></div>
        <div class="grid gap-5 md:grid-cols-3">
          ${SERVICES.map((s) => card(`<div class="mb-5 grid h-14 w-14 place-items-center rounded-2xl text-on-accent text-xl font-bold" style="background:${s.color}">${s.icon}</div><h3 class="font-display text-3xl font-bold">${s.title}</h3><p class="mt-2 text-soft">${s.text}</p><a href="#/services" class="mt-4 inline-block font-semibold no-underline" style="color:var(--link)">Read more →</a>`)).join("")}
        </div>
      </div>
    </section>

    <section class="section pt-0">
      <div class="wrap">
        <div class="reveal relative mx-auto max-w-[820px] overflow-hidden rounded-[32px] border border-line bg-surface p-8 md:p-12" id="voiceCarousel" role="region" aria-roledescription="carousel" aria-label="Client testimonials">
          <div class="flex transition-transform duration-700 ease-[cubic-bezier(.2,.7,.1,1)]" id="voiceTrack">
            ${TESTIMONIALS.map((t) => `<figure class="m-0 w-full shrink-0 px-2"><p class="mb-4 tracking-widest" style="color:var(--sun)">★★★★★</p><blockquote class="m-0 font-display text-3xl font-medium leading-snug md:text-4xl">“${t.q}”</blockquote><figcaption class="mt-6 font-semibold">${t.n} <span class="font-normal text-soft">· ${t.r}</span></figcaption></figure>`).join("")}
          </div>
          <div class="mt-8 flex items-center justify-between gap-4">
            <div class="flex gap-2" id="voiceDots">${TESTIMONIALS.map((t, i) => `<button type="button" class="h-2.5 w-2.5 rounded-full border-0 transition" style="background:${t.c}" data-i="${i}" aria-label="Show testimonial ${i + 1}"></button>`).join("")}</div>
            <div class="flex gap-2">
              <button id="voicePrev" type="button" class="grid h-11 w-11 place-items-center rounded-full border border-line" aria-label="Previous testimonial">←</button>
              <button id="voiceNext" type="button" class="grid h-11 w-11 place-items-center rounded-full border border-line" aria-label="Next testimonial">→</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    ${cta()}`;
	},

	work() {
		return `
    ${pageHead("Selected work", "Student projects", "var(--coral)", "Web and design projects I have built as a student. Open any project for the full story.", "Purpose", "Show proof of results and let visitors find relevant work.")}
    <section class="section pt-0">
      <div class="wrap">
        <div class="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div class="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            ${["all", "web", "product"].map((f, i) => `<button class="filter-btn rounded-full border-2 border-line bg-surface px-4 py-2 font-semibold" data-filter="${f}" aria-pressed="${i === 0}" style="${i === 0 ? "background:var(--ink);color:var(--bg);border-color:var(--ink)" : ""}">${f === "all" ? "All" : f[0].toUpperCase() + f.slice(1)}</button>`).join("")}
          </div>
          <div class="flex w-full max-w-md flex-wrap gap-2">
            <select id="workSort" class="form-select w-auto rounded-full px-4" aria-label="Sort projects"><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="az">A to Z</option></select>
            <input id="workSearch" type="search" class="form-control min-w-0 flex-1 rounded-full px-4" placeholder="Search projects" aria-label="Search projects">
          </div>
        </div>
        <div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3" id="workGrid">
          ${PROJECTS.map(
						(p) => `
            <a href="#/work/${p.id}" class="work-item reveal card-tilt flex min-h-[320px] flex-col justify-between rounded-[24px] p-7 text-white no-underline" data-cat="${p.cat}" data-year="${p.year}" data-title="${p.title}" data-text="${(p.title + " " + p.tag + " " + p.summary).toLowerCase()}" style="background:${p.color}">
              <img src="${p.cover}" alt="" loading="lazy" class="img-fade mb-4 aspect-[4/5] w-full rounded-2xl object-cover">
              <span class="self-start rounded-full bg-white/25 px-3 py-1 text-sm font-semibold">${p.tag} · ${p.year}</span>
              <span><span class="block font-display text-4xl font-bold tracking-tight">${p.title}</span><span class="mt-2 block text-sm opacity-90">${p.summary}</span></span>
            </a>`,
					).join("")}
        </div>
        <p id="workEmpty" class="mt-8 hidden text-soft">No projects match. Try another word or filter.</p>
      </div>
    </section>
    ${cta()}`;
	},

	caseStudy(id) {
		const p = PROJECTS.find((x) => x.id === id);
		if (!p) return notFound();
		const idx = PROJECTS.indexOf(p);
		const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
		const next = PROJECTS[(idx + 1) % PROJECTS.length];
		return `
    <section class="section pb-6">
      <div class="wrap">
        <div class="mb-6 flex flex-wrap gap-3 text-sm"><a href="#/work" class="text-soft no-underline">Work</a><span class="text-soft">/</span><span>${p.title}</span></div>
        <div class="mb-6">${purpose("Purpose", "Explain one project from problem to result.")}</div>
        <img src="${p.banner || p.cover}" alt="${p.title} cover image" loading="lazy" class="img-fade mb-6 aspect-[16/9] w-full rounded-[32px] object-cover">
        <div class="rounded-[32px] p-8 text-white md:p-14" style="background:${p.color}">
          <span class="rounded-full bg-white/25 px-3 py-1 text-sm font-semibold">${p.tag} · ${p.year}</span>
          <h1 class="font-display h-xl mt-5">${p.title}</h1>
          <p class="mt-5 max-w-[46ch] text-lg">${p.summary}</p>
          <button id="saveBtn" class="btn-pill mt-6 bg-white text-on-light" type="button">♡ Save project</button>
        </div>
      </div>
    </section>

    <section class="section pt-0">
      <div class="wrap">
        <ul class="nav nav-pills mb-8 gap-2" role="tablist">
          <li class="nav-item"><button class="nav-link active" data-bs-toggle="pill" data-bs-target="#tab-over" type="button" role="tab">Overview</button></li>
          <li class="nav-item"><button class="nav-link" data-bs-toggle="pill" data-bs-target="#tab-app" type="button" role="tab">Approach</button></li>
          <li class="nav-item"><button class="nav-link" data-bs-toggle="pill" data-bs-target="#tab-cmp" type="button" role="tab">Before and after</button></li>
          <li class="nav-item"><button class="nav-link" data-bs-toggle="pill" data-bs-target="#tab-res" type="button" role="tab">Results</button></li>
        </ul>
        <div class="tab-content">
          <div class="tab-pane fade show active" id="tab-over" role="tabpanel">
            <div class="grid gap-8 lg:grid-cols-2">
              <div><h2 class="font-display text-4xl font-bold">The challenge</h2><p class="mt-3 text-soft">${p.challenge}</p></div>
              <div><h2 class="font-display text-4xl font-bold">Tools and skills</h2><div class="mt-3 flex flex-wrap gap-2">${p.stack.map((s) => `<span class="rounded-full border-2 border-ink px-4 py-1.5 text-sm font-medium">${s}</span>`).join("")}</div></div>
            </div>
          </div>
          <div class="tab-pane fade" id="tab-app" role="tabpanel"><h2 class="font-display text-4xl font-bold">How we approached it</h2><p class="mt-3 max-w-[60ch] text-soft">${p.approach}</p></div>
          <div class="tab-pane fade" id="tab-cmp" role="tabpanel">
            <h2 class="font-display text-4xl font-bold">Before and after</h2>
            <p class="mt-2 text-soft">Drag the slider to compare the earlier version with the final design.</p>
            <div class="relative mt-5 aspect-video overflow-hidden rounded-3xl" style="--pos:50%">
              <div class="absolute inset-0 grid place-items-center font-display text-3xl font-bold text-ink" style="background:var(--line)">Before</div>
              <div class="absolute inset-0 grid place-items-center font-display text-3xl font-bold text-white" style="background:${p.color};clip-path:inset(0 calc(100% - var(--pos)) 0 0)">After</div>
              <input type="range" min="0" max="100" value="50" class="ba-range absolute inset-x-0 bottom-4 mx-auto w-[80%]" aria-label="Compare before and after">
            </div>
          </div>
          <div class="tab-pane fade" id="tab-res" role="tabpanel">
            <h2 class="font-display text-4xl font-bold">The result</h2><p class="mt-3 max-w-[60ch] text-soft">${p.result}</p>
            <div class="mt-6 grid grid-cols-3 gap-3">${p.stats.map(([v, l]) => `<div class="rounded-2xl border border-line bg-surface p-5 text-center"><b class="block font-display text-4xl" style="color:var(--violet)">${v}</b><span class="text-sm text-soft">${l}</span></div>`).join("")}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="section pt-0">
      <div class="wrap grid gap-4 md:grid-cols-2">
        <a href="#/work/${prev.id}" class="rounded-3xl border border-line bg-surface p-7 no-underline text-ink"><span class="text-sm text-soft">← Previous project</span><span class="mt-2 block font-display text-3xl font-bold">${prev.title}</span></a>
        <a href="#/work/${next.id}" class="rounded-3xl border border-line bg-surface p-7 text-right no-underline text-ink"><span class="text-sm text-soft">Next project →</span><span class="mt-2 block font-display text-3xl font-bold">${next.title}</span></a>
      </div>
    </section>
    ${cta("Want to work together?")}`;
	},

	services() {
		return `
    ${pageHead("What I do", "Services built around your goals", "var(--mint)", "Choose one service or combine them. Each one has a clear scope, timeline, and deliverables.", "Purpose", "Explain what I offer, what it costs, and how I work.")}
    <section class="section pt-0">
      <div class="wrap grid gap-5 md:grid-cols-3">
        ${SERVICES.map((s) => card(`<div class="mb-5 grid h-14 w-14 place-items-center rounded-2xl text-xl font-bold text-ink" style="background:${s.color}">${s.icon}</div><h2 class="font-display text-3xl font-bold">${s.title}</h2><p class="mt-2 text-soft">${s.text}</p><p class="mt-4 font-display text-2xl font-bold">${s.price}</p>`)).join("")}
      </div>
    </section>

    <section class="section pt-0">
      <div class="wrap grid gap-12 lg:grid-cols-2">
        <div class="reveal">
          <span class="eyebrow text-white" style="background:var(--violet)">Details</span>
          <h2 class="font-display h-lg mt-4">What is included</h2>
          <div class="accordion mt-6" id="svcAcc">
            ${SERVICES.map(
							(s, i) => `
              <div class="accordion-item border-b border-line">
                <h3 class="accordion-header"><button class="accordion-button ${i ? "collapsed" : ""} py-4 font-display text-xl" data-bs-toggle="collapse" data-bs-target="#svc${i}" type="button" aria-expanded="${i === 0}">${s.title}</button></h3>
                <div id="svc${i}" class="accordion-collapse collapse ${i === 0 ? "show" : ""}" data-bs-parent="#svcAcc"><div class="accordion-body px-0 pb-4"><ul class="m-0 grid list-none gap-2 p-0">${s.items.map((x) => `<li>✓ ${x}</li>`).join("")}</ul></div></div>
              </div>`,
						).join("")}
          </div>
        </div>
        <div class="reveal">
          <span class="eyebrow" style="background:var(--sky);color:#05253D">Process</span>
          <h2 class="font-display h-lg mt-4">How a project runs</h2>
          <ol class="mt-6 m-0 grid list-none gap-4 p-0">
            ${[
							[
								"Discover",
								"Goals, audience, and success measures.",
								"var(--coral)",
							],
							[
								"Design",
								"Sketches, wireframes, then tested visuals.",
								"var(--sun)",
							],
							[
								"Build",
								"Production code with access and speed built in.",
								"var(--mint)",
							],
							["Launch", "Testing, handover, and support.", "var(--pink)"],
						]
							.map(
								([t, d, c], i) => `
              <li class="flex gap-4 rounded-2xl border border-line bg-surface p-5"><span class="font-display text-4xl font-bold" style="color:${c}">0${i + 1}</span><span><b class="block font-display text-2xl">${t}</b><span class="text-soft">${d}</span></span></li>`,
							)
							.join("")}
          </ol>
        </div>
      </div>
    </section>
    ${cta()}`;
	},

	about() {
		return `
    ${pageHead("About me", "Small team, big ideas", "var(--violet)", "I design layouts in Figma and build them with HTML, CSS, Tailwind CSS and Bootstrap.", "Purpose", "Build trust and show who is behind the work.")}
    <section class="section pt-0">
      <div class="wrap grid gap-12 lg:grid-cols-2">
        <div class="reveal prose-lite">
          <h2 class="font-display h-lg">My story</h2>
          <p class="mt-5">I am a Management Information System student in Phnom Penh with a strong interest in web design and front-end development.</p>
          <p>I enjoy learning new technologies, creating user-friendly websites, and working with others on projects.</p>
          <p>Outside class I am learning Python, AI tools and Photoshop.</p>
        </div>
        <div class="reveal">
          <h2 class="font-display text-3xl font-bold">Experience</h2>
          <ol class="relative mt-6 m-0 list-none border-l-4 p-0 pl-8" style="border-color:var(--line)">
            ${TIMELINE.map(([y, t, d, c]) => `<li class="relative pb-8"><span class="absolute -left-[46px] top-1 h-5 w-5 rounded-full border-4" style="background:${c};border-color:var(--bg)"></span><p class="m-0 text-sm font-bold" style="color:${c}">${y}</p><h3 class="mt-1 font-display text-2xl font-bold">${t}</h3><p class="mt-1 text-soft">${d}</p></li>`).join("")}
          </ol>
        </div>
      </div>
    </section>

    <section class="section pt-0">
      <div class="wrap grid gap-12 lg:grid-cols-2">
        <div class="reveal">
          <h2 class="font-display h-lg">Strengths</h2>
          <div class="mt-6 grid gap-6">
            <div class="flex flex-wrap gap-2">${SKILLS.map((n) => `<span class="rounded-full border-2 border-ink px-4 py-2 text-sm font-semibold">${n}</span>`).join("")}</div>
          </div>
        </div>
        <div class="reveal">
          <h2 class="font-display h-lg">Values</h2>
          <div class="mt-6 grid gap-4 sm:grid-cols-2">
            ${[
							[
								"Learning",
								"I enjoy learning new technologies.",
								"var(--coral)",
							],
							[
								"User-friendly",
								"Creating websites that are easy to use.",
								"var(--mint)",
							],
							["Teamwork", "Working with others on projects.", "var(--violet)"],
							[
								"Problem solving",
								"Fixing layout and function issues step by step.",
								"var(--sun)",
							],
						]
							.map(([t, d, c]) =>
								card(
									`<span class="mb-3 block h-3 w-12 rounded-full" style="background:${c}"></span><b class="font-display text-2xl">${t}</b><p class="mb-0 mt-1 text-soft">${d}</p>`,
								),
							)
							.join("")}
          </div>
        </div>
      </div>
    </section>

    <section class="section pt-0">
      <div class="wrap">
        <div class="reveal mb-10"><span class="eyebrow text-on-accent" style="background:var(--pink)">Team</span><h2 class="font-display h-lg mt-4">Who I am</h2></div>
        <div class="grid gap-5 md:grid-cols-3">
          ${TEAM.map((m) => `<button type="button" class="reveal group block w-full overflow-hidden rounded-3xl border border-line bg-surface text-left" data-profile aria-haspopup="dialog" aria-label="View full profile of ${m.name}"><span class="block overflow-hidden"><img src="${m.photo}" alt="Portrait of ${m.name}" width="640" height="640" loading="lazy" class="img-fade aspect-square w-full object-cover transition duration-500 group-hover:scale-105"></span><span class="block p-6"><span class="block font-display text-2xl font-bold">${m.name}</span><span class="block text-soft">${m.role}</span><span class="mt-3 block font-semibold" style="color:var(--link)">View full profile →</span></span></button>`).join("")}
        </div>
      </div>
    </section>
    ${cta()}`;
	},

	pricing() {
		return `
    ${pageHead("Pricing", "Services and pricing", "var(--pink)", "Every project is different, so I give a quote after we talk about your goals.", "Purpose", "Help visitors compare packages and estimate a budget.")}
    <section class="section pt-0">
      <div class="wrap">
        <div class="mb-8 flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-surface p-4"><span class="eyebrow text-on-accent" style="background:var(--coral)">Limited</span><span id="slotsText" class="font-semibold"></span></div>
        <div class="mb-8 inline-flex rounded-full border-2 border-line bg-surface p-1" role="group" aria-label="Billing period">
          <button class="billing-btn rounded-full px-5 py-2 font-semibold" data-billing="project" aria-pressed="true" style="background:var(--ink);color:var(--bg)">Per project</button>
          <button class="billing-btn rounded-full px-5 py-2 font-semibold" data-billing="retainer" aria-pressed="false">Monthly retainer</button>
        </div>
        <div class="grid items-stretch gap-5 md:grid-cols-3">
          ${PLANS.map(
						(p) => `
            <div class="reveal relative flex flex-col rounded-3xl p-9 ${p.featured ? "text-white md:-translate-y-2" : "border-2 border-line bg-surface"}" style="${p.featured ? "background:linear-gradient(170deg,var(--violet),var(--pink))" : ""}">
              ${p.featured ? '<span class="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-bold uppercase tracking-widest text-ink" style="background:var(--sun)">Most popular</span>' : ""}
              <h2 class="font-display text-3xl font-bold">${p.name}</h2>
              <p class="${p.featured ? "text-white/90" : "text-soft"}">${p.desc}</p>
              <div class="my-4 font-display text-5xl font-bold">${p.project ? `<span class="price" data-project="${money(p.project)}" data-retainer="${money(p.retainer)}">${money(p.project)}</span> <small class="text-base font-medium opacity-75">from</small>` : `<span class="price" data-project="Custom" data-retainer="Custom">Custom</span>`}</div>
              <ul class="mb-8 grid flex-1 list-none gap-2 p-0">${p.feats.map((f) => `<li>✓ ${f}</li>`).join("")}</ul>
              <a href="#/contact" class="btn-pill justify-center ${p.featured ? "bg-white text-on-light" : "border-2 border-ink text-ink"}">Choose ${p.name}</a>
            </div>`,
					).join("")}
        </div>
      </div>
    </section>

    <section class="section pt-0">
      <div class="wrap grid items-center gap-10 lg:grid-cols-2">
        <div class="reveal">
          <span class="eyebrow" style="background:var(--mint);color:#06281F">Guide</span>
          <h2 class="font-display h-lg mt-4">Budget guide</h2>
          <p class="mt-4 max-w-[42ch] text-soft">Move the sliders. This is a starting point and I'll confirm the exact quote after we talk.</p>
        </div>
        <div class="reveal rounded-[32px] border border-line bg-surface p-7 md:p-10">
          <label for="pages" class="mb-1 flex justify-between font-semibold"><span>Pages or screens</span><span id="pagesVal">5</span></label>
          <input id="pages" type="range" min="1" max="20" value="5" class="mb-6 w-full">
          <label for="features" class="mb-1 flex justify-between font-semibold"><span>Custom features</span><span id="featVal">2</span></label>
          <input id="features" type="range" min="0" max="10" value="2" class="mb-6 w-full">
          <label for="timeline" class="mb-1 flex justify-between font-semibold"><span>Timeline (weeks)</span><span id="timeVal">6</span></label>
          <input id="timeline" type="range" min="2" max="16" value="6" class="mb-8 w-full">
          <div class="rounded-3xl p-6 text-white" style="background:linear-gradient(135deg,var(--violet),var(--pink))"><p class="m-0 text-sm font-semibold uppercase tracking-widest opacity-90">Estimated range</p><p class="m-0 mt-2 font-display text-4xl font-bold" id="estimateOut"></p></div>
        </div>
      </div>
    </section>

    <section class="section pt-0">
      <div class="wrap grid items-start gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <div class="reveal"><span class="eyebrow text-on-accent" style="background:var(--sun)">FAQ</span><h2 class="font-display h-lg mt-4">Common questions</h2><p class="mt-4 text-soft">Can't find your answer? <a href="#/contact" style="color:var(--link)">Send me a message.</a></p></div>
        <input id="faqSearch" type="search" class="form-control mb-4 rounded-full px-4" placeholder="Search questions" aria-label="Search FAQ">
        <p id="faqEmpty" class="hidden text-soft">No matching questions. Try another word.</p>
        <div class="accordion reveal" id="faqAcc">
          ${FAQS.map(
						([q, a], i) => `
            <div class="accordion-item border-b border-line">
              <h3 class="accordion-header"><button class="accordion-button ${i ? "collapsed" : ""} py-4 font-display text-lg" data-bs-toggle="collapse" data-bs-target="#faq${i}" type="button" aria-expanded="${i === 0}">${q}</button></h3>
              <div id="faq${i}" class="accordion-collapse collapse ${i === 0 ? "show" : ""}" data-bs-parent="#faqAcc"><div class="accordion-body px-0 pb-4">${a}</div></div>
            </div>`,
					).join("")}
        </div>
      </div>
    </section>
    ${certSection()}
    ${cta()}`;
	},

	blog() {
		return `
    ${pageHead("Insights", "Learning notes", "var(--sky)", "Short notes on what I am learning in web design, front-end development and tools.", "Purpose", "Show expertise and give visitors a reason to return.")}
    <section class="section pt-0">
      <div class="wrap">
        <div class="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter articles">
          ${["All", "Web", "Design", "Tools"].map((c, i) => `<button class="blog-filter rounded-full border-2 border-line bg-surface px-4 py-2 font-semibold" data-cat="${c}" aria-pressed="${i === 0}" style="${i === 0 ? "background:var(--ink);color:var(--bg);border-color:var(--ink)" : ""}">${c}</button>`).join("")}
        </div>
        <div class="grid gap-5 md:grid-cols-3" id="postGrid">
          ${POSTS.map(
						(p) => `
            <button class="post-item reveal card-tilt flex flex-col gap-3 rounded-3xl border border-line bg-surface p-7 text-left text-ink" data-cat="${p.cat}" data-id="${p.id}">
              <span class="text-xs font-bold uppercase tracking-widest" style="color:${p.color}">${p.cat} · ${p.read} min read</span>
              <span class="font-display text-2xl font-bold leading-tight tracking-tight">${p.title}</span>
              <span class="mt-auto font-semibold" style="color:${p.color}">Read article →</span>
            </button>`,
					).join("")}
        </div>
      </div>
    </section>
    ${cta("Want new notes by email?")}`;
	},

	contact() {
		return `
    ${pageHead("Contact", "Let's make something good.", "var(--coral)", "Tell me about your project. I reply as soon as I can. You can also book a free 30-minute call.", "Purpose", "Turn interest into a real conversation.")}
    <section class="section pt-0">
      <div class="wrap grid items-start gap-12 lg:grid-cols-2">
        <div class="reveal">
          <h2 class="font-display text-3xl font-bold">Send a message</h2>
          <form id="contactForm" class="mt-6 grid gap-4 rounded-[32px] border border-line bg-surface p-6 md:p-8" novalidate>
            <div class="grid gap-4 sm:grid-cols-2">
              <div><label for="cName" class="mb-1 block text-sm font-semibold">Name</label><input id="cName" name="name" class="form-control" required autocomplete="name" placeholder="Jane Doe"><div class="invalid-feedback">Please enter your name.</div></div>
              <div><label for="cEmail" class="mb-1 block text-sm font-semibold">Email</label><input id="cEmail" name="email" type="email" class="form-control" required autocomplete="email" placeholder="jane@company.com"><div class="invalid-feedback">Please enter a valid email.</div></div>
            </div>
            <div><label for="cCompany" class="mb-1 block text-sm font-semibold">Company</label><input id="cCompany" name="company" class="form-control" placeholder="Optional"></div>
            <fieldset><legend class="mb-2 text-sm font-semibold">What do you need?</legend>
              <div class="flex flex-wrap gap-2">
                ${["Product design", "Web development", "Brand identity", "Other"].map((s, i) => `<input type="checkbox" class="btn-check" id="sv${i}" name="service" value="${s}"><label class="rounded-full border-2 border-line px-4 py-2 font-semibold" for="sv${i}">${s}</label>`).join("")}
              </div>
            </fieldset>
            <div><label for="cBudget" class="mb-1 block text-sm font-semibold">Budget</label><select id="cBudget" name="budget" class="form-select"><option>Under $5k</option><option>$5k to $15k</option><option>$15k to $40k</option><option>$40k+</option></select></div>
            <div><label for="cMsg" class="mb-1 block text-sm font-semibold">Project details</label><textarea id="cMsg" name="message" rows="5" class="form-control" required placeholder="What are you building, and when do you need it?"></textarea><div class="invalid-feedback">Please describe your project.</div></div>
            <div class="flex flex-wrap items-center gap-4"><button class="btn-pill bg-coral text-on-accent" type="submit">Send message →</button><p class="m-0 text-sm text-soft">Opens your email app with everything filled in.</p></div>
          </form>
        </div>

        <div class="reveal">
          <h2 class="font-display text-3xl font-bold">Request a call time</h2>
          <p class="mt-2 text-soft">Times in your timezone: <b id="tzName" class="text-ink"></b></p>
          <div class="mt-6 rounded-[32px] border border-line bg-surface p-6 md:p-8">
            <p class="mb-3 font-semibold">1. Choose a day</p>
            <div id="dayGrid" class="mb-6 grid grid-cols-4 gap-2 sm:grid-cols-7" role="group" aria-label="Available days"></div>
            <p class="mb-3 font-semibold">2. Choose a time</p>
            <div id="timeGrid" class="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-5" role="group" aria-label="Available times"><span class="col-span-full text-soft">Select a day first.</span></div>
            <a id="bookBtn" href="#/contact" class="btn-pill pointer-events-none opacity-50 text-on-accent" style="background:var(--coral)">Request this slot</a>
          </div>
          <div class="mt-6 grid gap-3">
            <div class="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4"><span class="grid h-10 w-10 place-items-center rounded-xl text-white" style="background:var(--mint)">✉</span><span>heng334466@gmail.com <button id="copyEmail" class="ms-2 rounded-full border border-line px-3 py-1 text-sm font-semibold">Copy</button></span></div>
            <div class="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4"><span class="grid h-10 w-10 place-items-center rounded-xl text-white" style="background:var(--sky)">◷</span><span>Based in Phnom Penh, Cambodia</span></div>
            <div class="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4"><span class="grid h-10 w-10 place-items-center rounded-xl text-white" style="background:var(--violet)">⌖</span><span>Phnom Penh, Cambodia</span></div>
          </div>
        </div>
      </div>
    </section>`;
	},

	notFound() {
		return notFound();
	},
};

function notFound() {
	return `<section class="section"><div class="wrap"><div class="mb-6">${purpose("Purpose", "Page not found. Guide the visitor back.")}</div><h1 class="font-display h-xl">Page not found</h1><p class="mt-5 text-soft">The page you were looking for does not exist.</p><a href="#/home" class="btn-pill mt-6 bg-ink text-bg">Back to home</a></div></section>`;
}
function cta(title = "Have a project in mind?") {
	return `
  <section class="section pt-0">
    <div class="wrap reveal grad-animate rounded-[40px] p-10 text-white md:p-16" style="background:linear-gradient(120deg,var(--coral),var(--pink) 45%,var(--violet),var(--sky))">
      <div class="grid items-center gap-8 lg:grid-cols-2">
        <div><h2 class="font-display h-lg">${title}</h2><p class="mt-3 opacity-90">Let's talk about your goals and find the right package.</p></div>
        <div class="flex flex-wrap gap-3 lg:justify-end"><a href="#/contact" class="btn-pill bg-white text-on-light">Start a project →</a><a href="mailto:heng334466@gmail.com" class="btn-pill border-2 border-white text-white">Email me</a></div>
      </div>
    </div>
  </section>`;
}

/* ==================== CERTIFICATES PAGES ==================== */
function certificatesPage() {
	return `
    ${pageHead("Credentials", "Certificates and courses", "var(--sky)", "Short courses I completed as a student, with the certificate for each one.", "Purpose", "Show proof of training for each skill.")}
    <section class="section pt-0">
      <div class="wrap">
        <div class="mb-8 flex flex-wrap items-center justify-between gap-4">
          <p class="m-0 text-soft">${CERTIFICATES.length} certificates</p>
          <input id="certSearch" type="search" class="form-control w-full max-w-md rounded-full px-4" placeholder="Search certificates" aria-label="Search certificates">
        </div>
        <div class="grid gap-5 md:grid-cols-2" id="certGrid">
          ${CERTIFICATES.map(
						(c) => `
          <a href="#/certificates/${c.id}" class="cert-item reveal card-tilt flex flex-col overflow-hidden rounded-3xl border border-line bg-surface text-ink no-underline" data-text="${(c.title + " " + c.issuer + " " + c.type + " " + c.summary).toLowerCase()}">
            <span class="relative block aspect-[4/3] w-full overflow-hidden" style="background:${c.color}">
              <span class="absolute inset-0 grid place-items-center p-6 text-center font-display text-2xl font-bold text-white">${c.title}</span>
              <img src="${c.image}" alt="${c.title} certificate" loading="lazy" class="img-fade absolute inset-0 h-full w-full object-cover" onerror="this.style.display='none'">
            </span>
            <span class="flex flex-1 flex-col gap-2 p-6">
              <span class="text-xs font-bold uppercase tracking-widest" style="color:${c.color}">${c.type} · ${c.date}</span>
              <span class="font-display text-3xl font-bold leading-tight">${c.title}</span>
              <span class="text-soft">${c.issuer}. ${c.summary}</span>
              <span class="mt-auto pt-2 font-semibold" style="color:var(--link)">View certificate →</span>
            </span>
          </a>`,
					).join("")}
        </div>
        <p id="certEmpty" class="mt-8 hidden text-soft">No certificates match. Try another word.</p>
      </div>
    </section>
    ${cta("Want to see my full training?")}`;
}

function certDetailPage(id) {
	const c = CERTIFICATES.find((x) => x.id === id);
	if (!c) return notFound();
	const idx = CERTIFICATES.indexOf(c);
	const prev = CERTIFICATES[(idx - 1 + CERTIFICATES.length) % CERTIFICATES.length];
	const next = CERTIFICATES[(idx + 1) % CERTIFICATES.length];
	const row = (label, value) =>
		`<div class="flex justify-between gap-4 border-b border-line pb-3"><dt class="text-soft">${label}</dt><dd class="m-0 text-right font-semibold">${value}</dd></div>`;
	return `
    <section class="section pb-6">
      <div class="wrap">
        <div class="mb-6 flex flex-wrap gap-3 text-sm"><a href="#/certificates" class="text-soft no-underline">Certificates</a><span class="text-soft">/</span><span>${c.title}</span></div>
        <div class="mb-6">${purpose("Purpose", "Show one certificate with its details.")}</div>
        <div class="grid items-start gap-10 lg:grid-cols-[1.2fr_.8fr]">
          <button type="button" class="block w-full overflow-hidden rounded-[32px] p-0" style="background:${c.color}" data-lightbox="${c.image}" data-lightbox-title="${c.title}, ${c.issuer}" aria-label="View ${c.title} certificate larger">
            <span class="relative block aspect-[4/3] w-full">
              <span class="absolute inset-0 grid place-items-center p-6 text-center font-display text-3xl font-bold text-white">${c.title}</span>
              <img src="${c.image}" alt="${c.title} certificate" class="img-fade absolute inset-0 h-full w-full object-cover" onerror="this.style.display='none'">
            </span>
          </button>
          <div class="reveal">
            <span class="eyebrow text-on-accent" style="background:${c.color}">${c.type}</span>
            <h1 class="font-display h-lg mt-4">${c.title}</h1>
            <p class="mt-4 text-soft">${c.about}</p>
            <dl class="mt-6 grid gap-3 text-sm">
              ${row("Issued by", c.issuer)}
              ${row("Dates", c.date)}
              ${row("Type", c.type)}
            </dl>
            <div class="mt-8 flex flex-wrap gap-3">
              <a href="mailto:heng334466@gmail.com?subject=${encodeURIComponent("Certificate request: " + c.title)}" class="btn-pill border-2 border-ink text-ink">Request a copy</a>
              <a href="#/certificates" class="btn-pill text-ink">← All certificates</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section pt-0">
      <div class="wrap grid gap-4 md:grid-cols-2">
        <a href="#/certificates/${prev.id}" class="rounded-3xl border border-line bg-surface p-7 no-underline text-ink"><span class="text-sm text-soft">← Previous certificate</span><span class="mt-2 block font-display text-3xl font-bold">${prev.title}</span></a>
        <a href="#/certificates/${next.id}" class="rounded-3xl border border-line bg-surface p-7 text-right no-underline text-ink"><span class="text-sm text-soft">Next certificate →</span><span class="mt-2 block font-display text-3xl font-bold">${next.title}</span></a>
      </div>
    </section>
    ${cta("Want to work together?")}`;
}

function wireCertFilter() {
	const input = $("#certSearch");
	if (!input) return;
	input.addEventListener("input", () => {
		const q = input.value.trim().toLowerCase();
		let shown = 0;
		$$(".cert-item").forEach((el) => {
			const ok = !q || el.dataset.text.includes(q);
			el.classList.toggle("hidden", !ok);
			if (ok) shown++;
		});
		$("#certEmpty").classList.toggle("hidden", shown > 0);
	});
}

/* ==================== ROUTER ==================== */
const app = $("#app");
const ROUTES = [
	"certificates",
	"home",
	"work",
	"services",
	"about",
	"pricing",
	"blog",
	"contact",
];
let typeTimer = null;
let disposers = [];

function parseHash() {
	const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
	return { page: parts[0] || "home", id: parts[1] };
}

function render() {
	const { page, id } = parseHash();
	clearTimeout(typeTimer);
	let html;
	if (page === "certificates") html = id ? certDetailPage(id) : certificatesPage();
	else if (page === "work" && id) html = PAGES.caseStudy(id);
	else if (ROUTES.includes(page)) html = PAGES[page]();
	else html = PAGES.notFound();
	app.innerHTML = html;
	$$("[data-route]").forEach((a) => {
		const active = a.dataset.route === (page === "work" && id ? "work" : page);
		a.classList.toggle("font-bold", active);
		if (active) a.setAttribute("aria-current", "page");
		else a.removeAttribute("aria-current");
	});
	window.scrollTo({
		top: 0,
		behavior: "instant" in window ? "instant" : "auto",
	});
	document.title =
		(page === "work" && id
			? PROJECTS.find((p) => p.id === id)?.title + " · "
			: "") + "Tha Leapheng";
	wirePage(page, id);
	observeReveals();
	if (page === "home") startTyper();
	if (page === "about" && id === "certificates")
		document
			.getElementById("certificates")
			?.scrollIntoView({ behavior: "smooth" });
}
window.addEventListener("hashchange", render);

/* ==================== PAGE WIRING ==================== */
function wirePage(page, id) {
	// Work filter and search
	if (page === "work" && !id) {
		const btns = $$(".filter-btn");
		let filter = "all",
			q = "";
		const apply = () => {
			let shown = 0;
			$$(".work-item").forEach((el) => {
				const ok =
					(filter === "all" || el.dataset.cat === filter) &&
					(!q || el.dataset.text.includes(q));
				el.classList.toggle("hidden", !ok);
				if (ok) shown++;
			});
			$("#workEmpty").classList.toggle("hidden", shown > 0);
		};
		const setPressed = (btn) =>
			btns.forEach((b) => {
				const on = b === btn;
				b.setAttribute("aria-pressed", on);
				b.style.background = on ? "var(--ink)" : "";
				b.style.color = on ? "var(--bg)" : "";
				b.style.borderColor = on ? "var(--ink)" : "";
			});
		btns.forEach((b) =>
			b.addEventListener("click", () => {
				filter = b.dataset.filter;
				setPressed(b);
				apply();
			}),
		);
		$("#workSearch").addEventListener("input", (e) => {
			q = e.target.value.trim().toLowerCase();
			apply();
		});
		// FEATURE NEW: sort projects by year or title
		$("#workSort").addEventListener("change", (e) => {
			const grid = $("#workGrid"),
				items = [...grid.children],
				mode = e.target.value;
			items.sort((a, b) =>
				mode === "az"
					? a.dataset.title.localeCompare(b.dataset.title)
					: mode === "oldest"
						? a.dataset.year - b.dataset.year
						: b.dataset.year - a.dataset.year,
			);
			items.forEach((el) => grid.appendChild(el));
		});
	}

	// Blog filter and article offcanvas
	if (page === "blog") {
		const btns = $$(".blog-filter");
		btns.forEach((b) =>
			b.addEventListener("click", () => {
				btns.forEach((x) => {
					const on = x === b;
					x.setAttribute("aria-pressed", on);
					x.style.background = on ? "var(--ink)" : "";
					x.style.color = on ? "var(--bg)" : "";
					x.style.borderColor = on ? "var(--ink)" : "";
				});
				$$(".post-item").forEach((el) =>
					el.classList.toggle(
						"hidden",
						b.dataset.cat !== "All" && el.dataset.cat !== b.dataset.cat,
					),
				);
			}),
		);
		$$(".post-item").forEach((el) =>
			el.addEventListener("click", () => {
				const p = POSTS.find((x) => x.id === el.dataset.id);
				$("#articleTag").textContent = p.cat;
				$("#articleTitle").textContent = p.title;
				$("#articleMeta").textContent = p.read + " min read";
				$("#articleBody").innerHTML = `<p>${p.body}</p>`;
				$("#readBar").style.width = "0%";
				bootstrap.Offcanvas.getOrCreateInstance($("#articleCanvas")).show();
			}),
		);
	}

	// Pricing billing toggle and estimator
	if (page === "pricing") {
		$$(".billing-btn").forEach((btn) =>
			btn.addEventListener("click", () => {
				$$(".billing-btn").forEach((b) => {
					const on = b === btn;
					b.setAttribute("aria-pressed", on);
					b.style.background = on ? "var(--ink)" : "";
					b.style.color = on ? "var(--bg)" : "";
				});
				const key = btn.dataset.billing === "retainer" ? "retainer" : "project";
				$$(".price").forEach((el) => {
					el.textContent = el.dataset[key];
				});
			}),
		);
		const pagesEl = $("#pages"),
			featEl = $("#features"),
			timeEl = $("#timeline");
		const update = () => {
			const pages = +pagesEl.value,
				feats = +featEl.value,
				weeks = +timeEl.value;
			$("#pagesVal").textContent = pages;
			$("#featVal").textContent = feats;
			$("#timeVal").textContent = weeks;
			const base = 800 + pages * 180 + feats * 350 + weeks * 60;
			const low = Math.round((base * 0.9) / 100) * 100,
				high = Math.round((base * 1.15) / 100) * 100;
			$("#estimateOut").textContent = money(low) + " to " + money(high);
		};
		[pagesEl, featEl, timeEl].forEach((el) =>
			el.addEventListener("input", update),
		);
		update();
	}

	// Contact: form, calendar, copy
	if (page === "contact") {
		const form = $("#contactForm");
		form.addEventListener("submit", (e) => {
			e.preventDefault();
			if (!form.checkValidity()) {
				form.classList.add("was-validated");
				return;
			}
			const d = new FormData(form);
			const services = d.getAll("service").join(", ") || "Not specified";
			const body =
				d.get("message") +
				"\n\nServices: " +
				services +
				"\nBudget: " +
				d.get("budget") +
				"\nCompany: " +
				(d.get("company") || "-") +
				"\n\nFrom: " +
				d.get("name") +
				" <" +
				d.get("email") +
				">";
			location.href = `mailto:heng334466@gmail.com?subject=${encodeURIComponent("Project enquiry from " + d.get("name"))}&body=${encodeURIComponent(body)}`;
			showToast("Opening your email app…");
		});
		$("#tzName").textContent = (
			Intl.DateTimeFormat().resolvedOptions().timeZone || "your local time"
		).replace(/_/g, " ");
		buildCalendar();
	}

	// Case study: before/after slider and save
	if (page === "work" && id) {
		const rng = $(".ba-range");
		if (rng)
			rng.addEventListener("input", (e) =>
				rng.parentElement.style.setProperty("--pos", e.target.value + "%"),
			);
		const sb = $("#saveBtn"),
			title = (PROJECTS.find((x) => x.id === id) || {}).title;
		const paint = () => {
			sb.textContent = SAVED.has(id) ? "♥ Saved" : "♡ Save project";
			$("#savedCount").textContent = SAVED.size;
			store.set("savedProjects", [...SAVED]);
		};
		sb.setAttribute("aria-pressed", String(SAVED.has(id)));
		sb.addEventListener("click", () => {
			SAVED.has(id) ? SAVED.delete(id) : SAVED.add(id);
			paint();
			showToast(SAVED.has(id) ? "Saved: " + title : "Removed from saved");
		});
		paint();
	}

	// FEATURE NEW: pricing page countdown to month end and FAQ search
	if (page === "pricing") {
		const now = new Date(),
			end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
		const days = Math.ceil((end - now) / 86400000);
		$("#slotsText").textContent =
			"Open for new web design projects. " +
			days +
			(days === 1 ? " day" : " days") +
			" left this month.";
		$("#faqSearch").addEventListener("input", (e) => {
			const q = e.target.value.trim().toLowerCase();
			let shown = 0;
			$$("#faqAcc .accordion-item").forEach((item) => {
				const ok = !q || item.textContent.toLowerCase().includes(q);
				item.classList.toggle("hidden", !ok);
				if (ok) shown++;
			});
			$("#faqEmpty").classList.toggle("hidden", shown > 0);
		});
	}

	// Copy email (contact + anywhere)
	const copy = $("#copyEmail");
	if (copy)
		copy.addEventListener("click", async () => {
			try {
				await navigator.clipboard.writeText("heng334466@gmail.com");
				showToast("Email copied to clipboard.");
			} catch (e) {
				showToast("Copy failed. Email: heng334466@gmail.com");
			}
		});

	// CV placeholder
	const cv = $("[data-cv]");
	if (cv)
		cv.addEventListener("click", (e) => {
			e.preventDefault();
			showToast("Add your CV file link to enable downloads.");
		});

	if (page === "home") initVoices();
	if (page === "certificates" && !id) wireCertFilter();
	$$(".img-fade").forEach((img) => {
		if (img.complete) img.classList.add("loaded");
	});

	// Skill bars on about page
	observeSkills();
	observeCounts();
}

/* Calendar */
let chosenDay = null,
	chosenTime = null;
function buildCalendar() {
	const dayGrid = $("#dayGrid"),
		timeGrid = $("#timeGrid"),
		book = $("#bookBtn");
	chosenDay = null;
	chosenTime = null;
	const today = new Date();
	for (let i = 1; i <= 14; i++) {
		const d = new Date(
			today.getFullYear(),
			today.getMonth(),
			today.getDate() + i,
		);
		if (d.getDay() === 0 || d.getDay() === 6) continue;
		const b = document.createElement("button");
		b.type = "button";
		b.className =
			"rounded-xl border-2 border-line bg-bg px-2 py-2 text-sm font-semibold";
		b.setAttribute("aria-pressed", "false");
		b.innerHTML = `<span class="block text-xs opacity-70">${d.toLocaleDateString([], { weekday: "short" })}</span>${d.getDate()}`;
		b.addEventListener("click", () => {
			dayGrid.querySelectorAll("button").forEach((x) => {
				x.setAttribute("aria-pressed", "false");
				x.style.background = "";
				x.style.color = "";
			});
			b.setAttribute("aria-pressed", "true");
			b.style.background = "var(--violet)";
			b.style.color = "#fff";
			chosenDay = d;
			chosenTime = null;
			renderSlots();
			updateBook();
		});
		dayGrid.appendChild(b);
	}
	function renderSlots() {
		timeGrid.innerHTML = "";
		SLOTS.forEach((s) => {
			const b = document.createElement("button");
			b.type = "button";
			b.textContent = s;
			b.className =
				"rounded-xl border-2 border-line bg-bg px-2 py-2 text-sm font-semibold";
			b.setAttribute("aria-pressed", "false");
			b.addEventListener("click", () => {
				timeGrid.querySelectorAll("button").forEach((x) => {
					x.setAttribute("aria-pressed", "false");
					x.style.background = "";
					x.style.color = "";
				});
				b.setAttribute("aria-pressed", "true");
				b.style.background = "var(--coral)";
				b.style.color = "#fff";
				chosenTime = s;
				updateBook();
			});
			timeGrid.appendChild(b);
		});
	}
	function updateBook() {
		if (chosenDay && chosenTime) {
			const label =
				chosenDay.toLocaleDateString([], {
					weekday: "long",
					month: "long",
					day: "numeric",
				}) +
				" at " +
				chosenTime;
			book.textContent = "Request " + label;
			book.href = `mailto:heng334466@gmail.com?subject=${encodeURIComponent("Call time request")}&body=${encodeURIComponent("Hi, I would like to book a 30-minute call on " + label + ". Thanks!")}`;
			book.classList.remove("pointer-events-none", "opacity-50");
		} else {
			book.textContent = "Request this slot";
			book.href = "#/contact";
			book.classList.add("pointer-events-none", "opacity-50");
		}
	}
}

/* Typewriter */
function startTyper() {
	const el = $("#typer");
	if (!el) return;
	const roles = [
		"web designer.",
		"front-end developer.",
		"UI prototyper.",
		"lifelong learner.",
	];
	if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
		el.textContent = roles[0];
		return;
	}
	let ri = 0,
		ci = 0,
		del = false;
	const tick = () => {
		if (!document.body.contains(el)) return;
		const w = roles[ri];
		el.textContent = del ? w.slice(0, --ci) : w.slice(0, ++ci);
		let d = del ? 45 : 90;
		if (!del && ci === w.length) {
			d = 1600;
			del = true;
		} else if (del && ci === 0) {
			del = false;
			ri = (ri + 1) % roles.length;
			d = 300;
		}
		typeTimer = setTimeout(tick, d);
	};
	tick();
}

/* Observers */
let revealIO, skillIO, countIO;
function observeReveals() {
	revealIO?.disconnect();
	revealIO = new IntersectionObserver(
		(es) =>
			es.forEach((en) => {
				if (en.isIntersecting) {
					en.target.classList.add("in");
					revealIO.unobserve(en.target);
				}
			}),
		{ threshold: 0.12 },
	);
	$$(".reveal").forEach((el) => {
		const sibs = el.parentElement
			? [...el.parentElement.children].filter((c) =>
					c.classList.contains("reveal"),
				)
			: [];
		el.style.transitionDelay =
			Math.min(Math.max(sibs.indexOf(el), 0) * 90, 540) + "ms";
		revealIO.observe(el);
	});
}
function observeSkills() {
	skillIO?.disconnect();
	skillIO = new IntersectionObserver(
		(es) =>
			es.forEach((en) => {
				if (en.isIntersecting) {
					en.target.style.width = en.target.dataset.w + "%";
					skillIO.unobserve(en.target);
				}
			}),
		{ threshold: 0.4 },
	);
	$$(".skill-bar").forEach((el) => skillIO.observe(el));
}
function observeCounts() {
	countIO?.disconnect();
	countIO = new IntersectionObserver(
		(es) =>
			es.forEach((en) => {
				if (!en.isIntersecting) return;
				const el = en.target,
					end = +el.dataset.count,
					t0 = performance.now(),
					dur = 1300;
				const step = (t) => {
					const k = Math.min((t - t0) / dur, 1);
					el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
					if (k < 1) requestAnimationFrame(step);
				};
				requestAnimationFrame(step);
				countIO.unobserve(el);
			}),
		{ threshold: 0.5 },
	);
	$$("[data-count]").forEach((el) => countIO.observe(el));
}

/* ==================== GLOBAL UI ==================== */
function showToast(msg) {
	$("#toastBody").textContent = msg;
	bootstrap.Toast.getOrCreateInstance($("#toast"), { delay: 3500 }).show();
}

// Theme
document.getElementById("themeBtn").addEventListener("click", toggleTheme);
syncThemeButton();
function isSiteDark() {
	const t = document.documentElement.getAttribute("data-theme");
	return t === "dark" || (t !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
}
function syncThemeButton() {
	const button = document.getElementById("themeBtn");
	const dark = isSiteDark();
	const nextTheme = dark ? "light" : "dark";

	button.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
	button.setAttribute("title", `Switch to ${nextTheme} mode`);
	button.setAttribute("aria-pressed", String(dark));
}

function toggleTheme() {
	const root = document.documentElement;
	const next = isSiteDark() ? "light" : "dark";
	root.setAttribute("data-theme", next);
	root.setAttribute("data-bs-theme", next);

	try {
		localStorage.setItem("portfolio-theme", next);
	} catch (error) {
		console.warn("Could not save the theme preference.", error);
	}

	syncThemeButton();
}

// Palette cycle
const PALETTES = ["sunset", "ocean", "forest", "berry"];
document.getElementById("paletteBtn").addEventListener("click", cyclePalette);
function cyclePalette() {
	const root = document.documentElement;
	const i = PALETTES.indexOf(root.getAttribute("data-palette"));
	root.setAttribute("data-palette", PALETTES[(i + 1) % PALETTES.length]);
	showToast("Palette: " + PALETTES[(i + 1) % PALETTES.length]);
}

// Font size
let fontScale = 100;
const applyFont = () => {
	document.documentElement.style.fontSize = fontScale + "%";
};
$("#fontUp").addEventListener("click", () => {
	fontScale = Math.min(fontScale + 10, 130);
	applyFont();
});
$("#fontDown").addEventListener("click", () => {
	fontScale = Math.max(fontScale - 10, 85);
	applyFont();
});
$("#fontReset").addEventListener("click", () => {
	fontScale = 100;
	applyFont();
});

// Clock
const clockEl = $("#localClock");
const tickClock = () => {
	clockEl.textContent = new Date().toLocaleTimeString([], {
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
	});
};
tickClock();
setInterval(tickClock, 1000);

// Search index and modal
const SEARCH = [
	...PROJECTS.map((p) => ({
		label: "Work: " + p.title + " (" + p.tag + ")",
		href: "#/work/" + p.id,
	})),
	...POSTS.map((p) => ({ label: "Insights: " + p.title, href: "#/blog" })),
	{
		label: "Services: web design, front-end development, design support",
		href: "#/services",
	},
	{ label: "About: story, experience, team", href: "#/about" },
	{ label: "Certificates: courses and certificates", href: "#/certificates" },
	{ label: "Pricing: packages, estimator, FAQ", href: "#/pricing" },
	{ label: "Contact: send a message or book a call", href: "#/contact" },
];
const sIn = $("#searchInput"),
	sOut = $("#searchResults");
function renderSearch() {
	const q = sIn.value.trim().toLowerCase();
	const hits = SEARCH.filter((i) => !q || i.label.toLowerCase().includes(q));
	sOut.innerHTML = hits.length
		? hits
				.map(
					(h) =>
						`<li><a href="${h.href}" class="block rounded-xl px-4 py-3 text-ink no-underline" data-bs-dismiss="modal">${h.label}</a></li>`,
				)
				.join("")
		: '<li class="px-4 py-3 text-soft">No results. Try another word.</li>';
}
sIn.addEventListener("input", renderSearch);
$("#searchModal").addEventListener("shown.bs.modal", () => {
	sIn.focus();
	renderSearch();
});

// Saved projects
const store = {
	get(key, fallback) {
		try {
			const v = JSON.parse(localStorage.getItem(key));
			return v === null ? fallback : v;
		} catch (e) {
			return fallback;
		}
	},
	set(key, value) {
		try {
			localStorage.setItem(key, JSON.stringify(value));
		} catch (e) {
			/* storage blocked: keep working in memory */
		}
	},
};
const SAVED = new Set(store.get("savedProjects", []));
$("#savedCount").textContent = SAVED.size;

// Newsletter in footer
$("#footNews").addEventListener("submit", (e) => {
	e.preventDefault();
	const f = e.target;
	if (!f.checkValidity()) {
		f.reportValidity();
		return;
	}
	f.reset();
	location.href =
		"mailto:heng334466@gmail.com?subject=" +
		encodeURIComponent("Subscribe to my notes") +
		"&body=" +
		encodeURIComponent("Please add me to your notes: " + email);
	showToast("Opening your email app...");
});

// FEATURE NEW: print or save as PDF
$("#printBtn").addEventListener("click", () => window.print());

// FEATURE NEW: article reading progress
$("#articleCanvas .offcanvas-body").addEventListener("scroll", (e) => {
	const el = e.target,
		max = el.scrollHeight - el.clientHeight;
	$("#readBar").style.width = (max > 0 ? (el.scrollTop / max) * 100 : 0) + "%";
});

// FEATURE NEW: auto-rotating testimonial carousel (home page)
function initVoices() {
	const track = $("#voiceTrack");
	if (!track) return;
	const n = track.children.length;
	let idx = 0,
		timer = null;
	const dots = $$("#voiceDots button");
	const show = (k) => {
		idx = (k + n) % n;
		track.style.transform = "translateX(" + -idx * 100 + "%)";
		dots.forEach((d, j) => {
			d.style.opacity = j === idx ? "1" : ".35";
			d.style.transform = j === idx ? "scale(1.35)" : "";
		});
	};
	const start = () => {
		stop();
		timer = setInterval(() => {
			if (!document.body.contains(track)) return stop();
			show(idx + 1);
		}, 6000);
	};
	const stop = () => {
		if (timer) clearInterval(timer);
		timer = null;
	};
	$("#voiceNext").addEventListener("click", () => {
		show(idx + 1);
		start();
	});
	$("#voicePrev").addEventListener("click", () => {
		show(idx - 1);
		start();
	});
	dots.forEach((d) =>
		d.addEventListener("click", () => {
			show(+d.dataset.i);
			start();
		}),
	);
	const box = $("#voiceCarousel");
	box.addEventListener("mouseenter", stop);
	box.addEventListener("mouseleave", start);
	show(0);
	start();
}

// FEATURE NEW: open the full profile dialog from the team card
document.addEventListener("click", (e) => {
	if (e.target.closest && e.target.closest("[data-profile]"))
		bootstrap.Modal.getOrCreateInstance($("#profileModal")).show();
});

// FEATURE NEW: image lightbox (click any image button with data-lightbox)
document.addEventListener("click", (e) => {
	const t = e.target.closest && e.target.closest("[data-lightbox]");
	if (!t) return;
	$("#lightboxImg").src = t.dataset.lightbox;
	$("#lightboxImg").alt = t.dataset.lightboxTitle || "";
	$("#lightboxTitle").textContent = t.dataset.lightboxTitle || "";
	bootstrap.Modal.getOrCreateInstance($("#lightboxModal")).show();
});

// FEATURE NEW: images fade in once loaded
document.addEventListener(
	"load",
	(e) => {
		if (e.target.classList && e.target.classList.contains("img-fade"))
			e.target.classList.add("loaded");
	},
	true,
);
$$(".img-fade").forEach((img) => {
	if (img.complete) img.classList.add("loaded");
});

// FEATURE: realistic Earth and galaxy background, drawn in code (no image files needed)
// Share this page
$("#shareBtn").addEventListener("click", async () => {
	try {
		if (navigator.share)
			await navigator.share({ title: document.title, url: location.href });
		else {
			await navigator.clipboard.writeText(location.href);
			showToast("Page link copied.");
		}
	} catch (err) {
		/* share cancelled */
	}
});

// Availability status based on local working hours
(() => {
	const now = new Date(),
		h = now.getHours(),
		day = now.getDay();
	const open = day > 0 && day < 6 && h >= 9 && h < 18;
	$("#openStatus").innerHTML = open
		? '<span style="color:var(--mint)">●</span> Online now, usually replies within an hour'
		: '<span style="color:var(--soft)">○</span> Offline, replies next working day';
})();

// Quick chat
const CHAT_ANSWERS = {
	Pricing:
		"Every project is quoted separately. Visit the Pricing page or send me the details on the Contact page.",
	Timeline:
		"Timelines depend on the project. Tell me the scope and deadline and I will reply as soon as I can.",
	Availability:
		"I am open to web design projects. Send a short brief to check availability.",
	"Book a call":
		"You can send me a message on the Contact page to arrange a call.",
};
const chatLog = $("#chatLog"),
	chatChips = $("#chatChips"),
	chatPanel = $("#chatPanel"),
	chatBtn = $("#chatBtn");
const addMsg = (text, who) => {
	const d = document.createElement("div");
	d.className =
		who === "me"
			? "ms-auto max-w-[80%] rounded-2xl px-3 py-2 text-white"
			: "max-w-[85%] rounded-2xl px-3 py-2 text-ink";
	d.style.background = who === "me" ? "var(--violet)" : "var(--bg)";
	d.textContent = text;
	chatLog.appendChild(d);
	chatLog.scrollTop = chatLog.scrollHeight;
};
[...Object.keys(CHAT_ANSWERS), "Contact me"].forEach((label) => {
	const b = document.createElement("button");
	b.type = "button";
	b.className = "rounded-full border-2 border-line px-3 py-1 font-semibold";
	b.textContent = label;
	b.addEventListener("click", () => {
		addMsg(label, "me");
		if (label === "Contact me") {
			location.hash = "#/contact";
			addMsg("Taking you to the contact page.", "bot");
			return;
		}
		setTimeout(() => addMsg(CHAT_ANSWERS[label], "bot"), 500);
	});
	chatChips.appendChild(b);
});
addMsg("Hi! Pick a topic below.", "bot");
chatBtn.addEventListener("click", () => {
	const nowHidden = chatPanel.classList.toggle("hidden");
	chatPanel.classList.toggle("flex", !nowHidden);
	chatBtn.setAttribute("aria-expanded", String(!nowHidden));
});

// FEATURE: parallax blobs and ripple on buttons
window.addEventListener(
	"scroll",
	() => {
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		$$("[data-speed]").forEach((el) => {
			el.style.translate =
				"0 " + window.scrollY * parseFloat(el.dataset.speed) + "px";
		});
	},
	{ passive: true },
);
document.addEventListener("pointerdown", (e) => {
	const b = e.target.closest && e.target.closest(".btn-pill");
	if (!b || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
	const r = b.getBoundingClientRect(),
		size = Math.max(r.width, r.height);
	const dot = document.createElement("span");
	dot.className = "ripple";
	dot.style.width = dot.style.height = size + "px";
	dot.style.left = e.clientX - r.left - size / 2 + "px";
	dot.style.top = e.clientY - r.top - size / 2 + "px";
	b.appendChild(dot);
	setTimeout(() => dot.remove(), 700);
});

// Skip link focuses the page content without changing the route
$("#skipLink").addEventListener("click", (e) => {
	e.preventDefault();
	$("#app").focus();
});

// Cookie banner
const cookie = $("#cookie");
const hideCookie = (choice) => {
	store.set("cookieChoice", choice);
	cookie.classList.add("hidden");
	cookie.classList.remove("flex");
};
if (!store.get("cookieChoice", null)) {
	cookie.classList.remove("hidden");
	cookie.classList.add("flex");
}
$("#cookieAccept").addEventListener("click", () => {
	hideCookie("accept");
	showToast("Cookie preferences saved.");
});
$("#cookieDecline").addEventListener("click", () => hideCookie("decline"));

// Progress, back to top
const progress = $("#progress"),
	toTop = $("#toTop");
const onScroll = () => {
	const h = document.documentElement,
		max = h.scrollHeight - h.clientHeight;
	progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
	const show = h.scrollTop > 600;
	toTop.classList.toggle("opacity-0", !show);
	toTop.classList.toggle("pointer-events-none", !show);
};
window.addEventListener("scroll", onScroll, { passive: true });
toTop.addEventListener("click", () =>
	window.scrollTo({ top: 0, behavior: "smooth" }),
);

// Cursor glow
const glow = $("#glow");
if (matchMedia("(hover: hover)").matches && glow) {
	window.addEventListener(
		"pointermove",
		(e) => {
			glow.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
		},
		{ passive: true },
	);
}

// Card spotlight and magnetic buttons
document.addEventListener(
	"pointermove",
	(e) => {
		const card = e.target.closest && e.target.closest(".card-tilt");
		if (card) {
			const r = card.getBoundingClientRect();
			card.style.setProperty("--mx", e.clientX - r.left + "px");
			card.style.setProperty("--my", e.clientY - r.top + "px");
		}
	},
	{ passive: true },
);
if (
	matchMedia("(hover: hover)").matches &&
	!matchMedia("(prefers-reduced-motion: reduce)").matches
) {
	let activeMagneticBtn = null;
	document.addEventListener(
		"pointermove",
		(e) => {
			const b = e.target.closest && e.target.closest(".btn-pill");
			if (activeMagneticBtn && activeMagneticBtn !== b) {
				activeMagneticBtn.style.translate = "";
			}
			activeMagneticBtn = b || null;
			if (b) {
				const r = b.getBoundingClientRect();
				b.style.translate =
					(e.clientX - (r.left + r.width / 2)) * 0.18 +
					"px " +
					(e.clientY - (r.top + r.height / 2)) * 0.25 +
					"px";
			}
		},
		{ passive: true },
	);
	document.addEventListener("pointerout", (e) => {
		const b = e.target.closest && e.target.closest(".btn-pill");
		if (b && !b.contains(e.relatedTarget)) {
			b.style.translate = "";
			if (activeMagneticBtn === b) activeMagneticBtn = null;
		}
	});
}

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
	const tag = (e.target.tagName || "").toLowerCase();
	if (
		["input", "textarea", "select"].includes(tag) ||
		e.target.isContentEditable ||
		e.metaKey ||
		e.ctrlKey
	)
		return;
	if (e.key === "/") {
		e.preventDefault();
		bootstrap.Modal.getOrCreateInstance($("#searchModal")).show();
	}
	if (e.key === "t") toggleTheme();
	if (e.key === "p") cyclePalette();
});

// Initial render
if (!location.hash) location.hash = "#/home";
render();