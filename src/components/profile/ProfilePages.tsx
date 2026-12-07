import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { localizePath } from "../../i18n/routing";
import { useLocale } from "../LocaleProvider";
import type { ProfileSection } from "./ProfileShell";

const pageCopy = {
	about: {
		zh: "关于我",
		en: "About",
		sub: "前端 / 全栈开发者 · AI 应用探索",
		summary: "Front-end / full-stack developer exploring applied AI",
		caption: "PROFILE / YUMENGJH",
	},
	footprints: {
		zh: "足迹",
		en: "Footprints",
		sub: "从写页面，到把一个想法做成能用的产品。",
		summary: "From building pages to making products people can use.",
		caption: "TIMELINE / SINCE 2021",
	},
	works: {
		zh: "作品",
		en: "Work",
		sub: "正在打磨的独立项目。",
		summary: "Independent projects in progress.",
		caption: "SELECTED WORK / YUMENGJH",
	},
	explore: {
		zh: "探索",
		en: "Explore",
		sub: "在产品之外，试一试工具和工作方式。",
		summary: "Experiments in tooling, workflows, and how we build.",
		caption: "EXPERIMENTS / YUMENGJH",
	},
} satisfies Record<ProfileSection, Record<string, string>>;

export function ProfilePage({ section }: { section: ProfileSection }) {
	const en = useLocale() === "en";
	const x = pageCopy[section];
	return (
		<main id="main-content" className={`pf-page pf-page--${section}`}>
			<header className="pf-page-intro">
				<p className="pf-index">{x.caption}</p>
				<h1>
					{en ? x.en : x.zh}
					<span>.</span>
				</h1>
				<p>{en ? x.summary : x.sub}</p>
			</header>
			{section === "about" ? (
				<About en={en} />
			) : section === "footprints" ? (
				<Footprints en={en} />
			) : section === "works" ? (
				<Works en={en} />
			) : (
				<Explore en={en} />
			)}
		</main>
	);
}

function About({ en }: { en: boolean }) {
	const locale = en ? "en" : "zh";
	return (
		<div className="pf-article">
			<Split title={en ? "What I build" : "我的开发实践"}>
				<p>
					{en
						? "I'm Mengliyu Xin, also known as yumengjh. I work across interface design, front-end and back-end development, testing, deployment, and maintenance."
						: "我是鱼梦江湖（Mengliyu Xin），常用 ID 是 yumengjh。我的开发实践涵盖页面设计与 UI/UX、前后端开发、测试验证，以及部署维护与持续迭代。"}
				</p>
				<p>
					{en
						? "I mostly work in JavaScript, TypeScript, and Java, using React, Next.js, Vue, NestJS, and Spring Boot."
						: "我主要使用 JavaScript / TypeScript 和 Java，常用 React、Next.js、Vue、NestJS 与 Spring Boot。"}
				</p>
			</Split>
			<Split title={en ? "How I work" : "我在意什么"}>
				<p>
					{en
						? "I care about developer experience, extensibility, and reliability. I use unit, integration, and end-to-end tests to cover edge cases, and pay attention to stable, highly available production design."
						: "我重视工程化、可扩展性与开发者体验（DX）。会用单元、集成与端到端测试覆盖边界情况，也关注面向企业应用的稳定性和高可用设计。"}
				</p>
			</Split>
			<Split title={en ? "Applied AI" : "AI 应用与工具"}>
				<p>
					{en
						? "I bring AI into planning, coding, debugging, and testing. I'm interested in agent collaboration, MCP servers, Skills, and automation. I still review changes and run the software to verify results."
						: "我把 AI 用在需求梳理、编码、调试与测试中，也关注 Agent 协作、MCP 服务、Skills 和工作流自动化。最终还是靠代码审查和实际运行来验证结果。"}
				</p>
				<Link className="pf-text-link" to={localizePath("/explore", locale)}>
					{en ? "Explore what I'm trying" : "看看我在探索什么"}{" "}
					<span aria-hidden="true">↗</span>
				</Link>
			</Split>
		</div>
	);
}
function Split({ title, children }: { title: string; children: ReactNode }) {
	return (
		<section className="pf-split">
			<h2>{title}</h2>
			<div>{children}</div>
		</section>
	);
}
function Footprints({ en }: { en: boolean }) {
	const entries = [
		[
			"2021",
			en ? "Getting started" : "从页面开始",
			en
				? "The start of my development timeline: learning the web and building interfaces."
				: "这是我的开发时间线起点，从学习 Web 和动手做页面开始。",
		],
		[
			en ? "In practice" : "开发实践",
			en ? "Beyond the interface" : "从前端往外走",
			en
				? "My practice expanded from the browser to APIs, data, testing, and deployment."
				: "练习逐渐从浏览器扩展到 API、数据、测试和部署。",
		],
		[
			"2026",
			en ? "Building complete projects" : "开始做完整的产品",
			en
				? "YU-DA, Yumer, and YumG Commerce represent different directions I've been building in."
				: "鱼搭、Yumer 和 YumG Commerce，是这一阶段关注的三个不同方向。",
		],
		[
			en ? "Now" : "现在",
			en ? "Still building" : "持续构建中",
			en
				? "Exploring AI workflows, agent collaboration, and better ways to verify what tools produce."
				: "继续探索 AI 工作流、Agent 协作，以及怎样验证工具交付的结果。",
		],
	];
	return (
		<ol className="pf-timeline">
			{entries.map(([date, title, desc]) => (
				<li key={date}>
					<div className="pf-timeline-date">{date}</div>
					<div>
						<h2>{title}</h2>
						<p>{desc}</p>
					</div>
				</li>
			))}
		</ol>
	);
}
const projects = [
	{
		name: "鱼搭 / YU-DA",
		en: "YU-DA",
		id: "01",
		tone: "lime",
		area: "AI 应用",
		areaEn: "Applied AI",
		zh: "AI 数字衣柜。把衣服整理成可搜索的衣橱，再按场景搭配、预览组合或试穿。",
		detail:
			"An AI wardrobe for organizing and searching clothes, putting outfits together, and previewing try-ons.",
		link: "https://yuda.yumg.cn/",
	},
	{
		name: "Yumer",
		en: "Yumer",
		id: "02",
		tone: "lilac",
		area: "编辑器",
		areaEn: "Editor",
		zh: "本地优先的文档编辑与发布，探索块级编辑、离线使用和个人内容管理。",
		detail:
			"Local-first document editing and publishing, with a focus on block editing, offline use, and personal content.",
	},
	{
		name: "YumG Commerce",
		en: "YumG Commerce",
		id: "03",
		tone: "blue",
		area: "全栈产品",
		areaEn: "Full stack",
		zh: "B2B2C 数字商品多商家交易平台，围绕平台、商家与买家的交易流程展开。",
		detail:
			"A B2B2C marketplace for digital goods, built around platform, seller, and buyer workflows.",
	},
	{
		name: "杂项实验集",
		en: "Small experiments",
		id: "04",
		tone: "gray",
		area: "工具实验",
		areaEn: "Tools",
		zh: "一些关于 CLI、工作流和新技术的小实验，先做出可运行的版本，再决定是否扩展。",
		detail:
			"Small CLI, workflow, and technology experiments. Start with something runnable, then decide what to grow.",
	},
] as const;
function Works({ en }: { en: boolean }) {
	return (
		<div className="pf-works">
			{projects.map((p) => (
				<article key={p.id} className="pf-work" data-tone={p.tone}>
					<div className="pf-work-top">
						<span>{p.id}</span>
						<span>{en ? p.areaEn : p.area}</span>
					</div>
					<h2>{en ? p.en : p.name}</h2>
					<p>{en ? p.detail : p.zh}</p>
					{"link" in p ? (
						<a className="pf-text-link" href={p.link}>
							{en ? "Open project" : "打开项目"}{" "}
							<span aria-hidden="true">↗</span>
						</a>
					) : p.id === "04" ? (
						<Link className="pf-text-link" to={en ? "/en/explore" : "/explore"}>
							{en ? "See experiments" : "看探索"}{" "}
							<span aria-hidden="true">↗</span>
						</Link>
					) : null}
				</article>
			))}
		</div>
	);
}
const lab = [
	{
		zh: "前端与编辑器",
		en: "Front-end & editors",
		tags: [
			"TypeScript",
			"React",
			"Next.js",
			"Vue 3",
			"TipTap",
			"ProseMirror",
			"SSR / ISR",
		],
	},
	{
		zh: "后端与数据",
		en: "Back-end & data",
		tags: [
			"NestJS",
			"Java 21",
			"Spring Boot",
			"REST / OpenAPI",
			"PostgreSQL",
			"SQLite",
			"MySQL",
		],
	},
	{
		zh: "工程与运维",
		en: "Engineering & operations",
		tags: [
			"Linux",
			"Docker",
			"Docker Compose",
			"Nginx",
			"GitHub Actions",
			"CI / CD",
		],
	},
	{
		zh: "AI 应用实践",
		en: "Applied AI",
		tags: [
			"Vercel AI SDK",
			"LangChain.js",
			"Streaming",
			"Tool Calling",
			"RAG",
			"Structured output",
		],
	},
	{
		zh: "AI 工具与工作流",
		en: "AI tools & workflows",
		tags: [
			"MCP",
			"Skills",
			"Agent collaboration",
			"Automation",
			"Review & verification",
		],
	},
	{
		zh: "跨端与桌面",
		en: "Cross-platform & desktop",
		tags: ["Electron", "Tauri", "UniApp", "Taro"],
	},
];
function Explore({ en }: { en: boolean }) {
	return (
		<div className="pf-lab-grid">
			{lab.map((item, i) => (
				<section className="pf-lab-item" key={item.en}>
					<div className="pf-index">
						{String(i + 1).padStart(2, "0")} /{" "}
						{String(lab.length).padStart(2, "0")}
					</div>
					<h2>{en ? item.en : item.zh}</h2>
					<ul>
						{item.tags.map((t) => (
							<li key={t}>{t}</li>
						))}
					</ul>
				</section>
			))}
		</div>
	);
}
