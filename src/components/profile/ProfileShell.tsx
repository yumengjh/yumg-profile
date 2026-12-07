import { Link, useRouterState } from "@tanstack/react-router";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { localizePath, routePath } from "../../i18n/routing";
import type { Model } from "../card-lab/art";
import { useLocale } from "../LocaleProvider";
import ThemeToggle from "../ThemeToggle";
import { CardChoice, useCardChoice } from "./card-choice";

export const sections = [
	{
		key: "about",
		zh: "关于我",
		en: "About",
		tagline: "从设计交互到部署上线。",
		detail: "From interaction design to production.",
	},
	{
		key: "footprints",
		zh: "足迹",
		en: "Footprints",
		tagline: "记录从 2021 年起的开发实践。",
		detail: "A short development timeline since 2021.",
	},
	{
		key: "works",
		zh: "作品",
		en: "Work",
		tagline: "鱼搭、Yumer 和正在打磨的项目。",
		detail: "YU-DA, Yumer, and projects in progress.",
	},
	{
		key: "explore",
		zh: "探索",
		en: "Explore",
		tagline: "Agent、MCP 与开发工具。",
		detail: "Agents, MCP, and developer tooling.",
	},
] as const;
export type ProfileSection = (typeof sections)[number]["key"];
type Menu = "cards" | "mobile" | ProfileSection;

export function ProfileShell({ children }: { children: ReactNode }) {
	const [model, setModel] = useState<Model>("hybrid");
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const isHome = routePath(pathname) === "/";
	return (
		<CardChoice.Provider value={{ model, choose: setModel }}>
			<div className="profile-site" data-home={isHome || undefined}>
				<ProfileNav isHome={isHome} />
				{children}
				{!isHome && <ProfileFooter />}
			</div>
		</CardChoice.Provider>
	);
}
function ProfileNav({ isHome }: { isHome: boolean }) {
	const locale = useLocale(),
		en = locale === "en";
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const home = en ? "/en" : "/";
	const root = useRef<HTMLElement>(null);
	const cardToggle = useRef<HTMLButtonElement>(null);
	const mobileToggle = useRef<HTMLButtonElement>(null);
	const [menu, setMenu] = useState<Menu | null>(null);
	const [rendered, setRendered] = useState<Menu | null>(null);
	const open = (next: Menu) => {
		setRendered(next);
		setMenu(next);
	};
	const [latched, setLatched] = useState(false);
	const [keyboard, setKeyboard] = useState(false);
	const { model, choose } = useCardChoice();
	const close = () => {
		setMenu(null);
		setLatched(false);
		setKeyboard(false);
	};
	// biome-ignore lint/correctness/useExhaustiveDependencies: Close transient navigation on every route change.
	useEffect(() => {
		setMenu(null);
		setLatched(false);
		setKeyboard(false);
	}, [pathname]);
	useEffect(() => {
		if (!menu) return;
		function handleEscape(e: KeyboardEvent) {
			if (e.key !== "Escape") return;
			e.preventDefault();
			if (
				menu === "mobile" ||
				(menu === "cards" && window.matchMedia("(max-width: 640px)").matches)
			)
				mobileToggle.current?.focus();
			else if (menu === "cards") cardToggle.current?.focus();
			setMenu(null);
			setLatched(false);
			setKeyboard(false);
		}
		window.addEventListener("keydown", handleEscape);
		return () => window.removeEventListener("keydown", handleEscape);
	}, [menu]);
	useEffect(() => {
		if (menu === "cards" && keyboard)
			root.current?.querySelector<HTMLElement>(".pf-choice")?.focus();
	}, [menu, keyboard]);
	const item = sections.find((x) => x.key === rendered);
	const hover = (name: Menu, e: React.PointerEvent) => {
		if (
			e.pointerType === "mouse" &&
			window.matchMedia("(min-width: 641px)").matches
		) {
			open(name);
			setLatched(false);
		}
	};
	const cardChoices = (
		<div className="pf-choices">
			{(
				[
					{ id: "hybrid", zh: "工具组", en: "Toolkit" },
					{ id: "loop", zh: "线圈", en: "Coil" },
				] as const
			).map((c) => (
				<Link
					key={c.id}
					className="pf-choice"
					to={home}
					onClick={() => {
						choose(c.id);
						close();
					}}
					data-selected={model === c.id}
				>
					<span className={`pf-mini pf-mini--${c.id}`} aria-hidden="true">
						<b>yumg</b>
					</span>
					<span>{en ? c.en : c.zh}</span>
					{model === c.id && (
						<span className="pf-selected">{en ? "Selected" : "当前"}</span>
					)}
				</Link>
			))}
		</div>
	);
	return (
		<>
			{/* biome-ignore lint/a11y/noStaticElementInteractions: Closes child menus only. */}
			<header
				ref={root}
				className="pf-header"
				data-open={!!menu}
				onPointerLeave={(e) => {
					if (
						e.pointerType === "mouse" &&
						!latched &&
						!root.current?.contains(document.activeElement)
					)
						close();
				}}
				onBlur={(e) => {
					if (!e.currentTarget.contains(e.relatedTarget as Node | null))
						close();
				}}
			>
				<div className="pf-nav-row">
					{!isHome && (
						<>
							<Link
								className="pf-brand"
								to={home}
								onClick={close}
								aria-label={en ? "YUMG home" : "YUMG 首页"}
							>
								YUMG<span>.</span>
							</Link>
							<nav
								className="pf-desktop-nav"
								aria-label={en ? "Primary navigation" : "主导航"}
							>
								{sections.map((s) => (
									<Link
										key={s.key}
										to={localizePath("/" + s.key, locale)}
										className="pf-nav-link"
										onPointerEnter={(e) => hover(s.key, e)}
										onClick={close}
										activeProps={{ "aria-current": "page" }}
									>
										{en ? s.en : s.zh}
									</Link>
								))}
								<button
									className="pf-nav-link"
									type="button"
									ref={cardToggle}
									aria-expanded={menu === "cards"}
									aria-controls={menu === "cards" ? "pf-dropdown" : undefined}
									onPointerEnter={(e) => hover("cards", e)}
									onClick={(e) => {
										if (menu === "cards" && latched) {
											close();
											return;
										}
										setKeyboard(e.detail === 0);
										open("cards");
										setLatched(true);
									}}
								>
									{en ? "Badge" : "卡片"}
									<span aria-hidden="true" className="pf-chevron">
										⌄
									</span>
								</button>
							</nav>
							<a className="pf-nav-external" href="https://github.com/yumengjh">
								GitHub <span aria-hidden="true">↗</span>
							</a>
						</>
					)}
					<button
						className="pf-mobile-toggle"
						ref={mobileToggle}
						type="button"
						aria-expanded={!!menu}
						aria-controls={menu ? "pf-dropdown" : undefined}
						onClick={() => {
							if (menu) {
								close();
								return;
							}
							setLatched(true);
							open("mobile");
						}}
					>
						{menu ? (en ? "Close" : "关闭") : en ? "Menu" : "菜单"}{" "}
						<span aria-hidden="true">{menu ? "×" : "≡"}</span>
					</button>
				</div>
				<div
					className="pf-dropdown"
					id="pf-dropdown"
					data-open={!!menu}
					inert={!menu}
					aria-hidden={!menu}
				>
					<div className="pf-dropdown-inner" key={rendered}>
						{rendered === "mobile" ? (
							<>
								<nav
									className="pf-mobile-links"
									aria-label={en ? "Primary navigation" : "主导航"}
								>
									{sections.map((s) => (
										<Link
											key={s.key}
											to={localizePath("/" + s.key, locale)}
											onClick={close}
										>
											{en ? s.en : s.zh}
										</Link>
									))}
									<a href="https://github.com/yumengjh">GitHub</a>
								</nav>
								<span className="pf-menu-eyebrow">
									{en ? "Badge editions" : "卡片款式"}
								</span>
								{cardChoices}
								{isHome && <ProfilePreferences current="/" en={en} />}
							</>
						) : rendered === "cards" ? (
							<>
								<span className="pf-menu-eyebrow">
									{en ? "Badge editions" : "卡片款式"}
								</span>
								{cardChoices}
							</>
						) : item ? (
							<>
								<span className="pf-menu-eyebrow">
									{en ? "Portfolio" : "个人网站"}
								</span>
								<Link
									className="pf-menu-title"
									to={localizePath("/" + item.key, locale)}
									onClick={close}
								>
									{en ? item.en : item.zh}
								</Link>
								<p className="pf-menu-note">
									{en ? item.detail : item.tagline}
								</p>
							</>
						) : null}
					</div>
				</div>
			</header>
			<div
				className="pf-overlay"
				aria-hidden="true"
				data-open={!!menu}
				onPointerEnter={(e) => {
					if (
						e.pointerType === "mouse" &&
						!latched &&
						!root.current?.contains(document.activeElement)
					)
						close();
				}}
				onPointerDown={close}
			/>
		</>
	);
}
function ProfileFooter() {
	const locale = useLocale(),
		en = locale === "en";
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const current = routePath(pathname);
	const here = sections.find((s) => "/" + s.key === current);
	const home = en ? "/en" : "/";
	return (
		<footer className="pf-footer">
			<div className="pf-footer-inner">
				<div className="pf-footer-brand">
					<Link to={home}>YUMG</Link>
					<span aria-hidden="true">›</span>
					<span>
						{here ? (en ? here.en : here.zh) : en ? "Home" : "个人主页"}
					</span>
				</div>
				<div className="pf-footer-middle">
					<nav aria-label={en ? "Footer navigation" : "页脚导航"}>
						{sections.map((s) => (
							<Link key={s.key} to={localizePath("/" + s.key, locale)}>
								{en ? s.en : s.zh}
							</Link>
						))}
					</nav>
					<a href="https://github.com/yumengjh">GitHub ↗</a>
				</div>
				<div className="pf-footer-bottom">
					<small>
						© 2026 {en ? "Mengliyu Xin" : "鱼梦江湖"} <span>@yumengjh</span>
					</small>
					<ProfilePreferences current={current} en={en} />
				</div>
			</div>
		</footer>
	);
}

function ProfilePreferences({ current, en }: { current: string; en: boolean }) {
	return (
		<div className="pf-preferences">
			<ThemeToggle segmented />
			<nav className="pf-segment" aria-label={en ? "Language" : "语言"}>
				<Link
					to={localizePath(current, "zh")}
					aria-label="简体中文"
					aria-current={!en ? "true" : undefined}
					lang="zh-CN"
				>
					中
				</Link>
				<Link
					to={localizePath(current, "en")}
					aria-label="English"
					aria-current={en ? "true" : undefined}
					lang="en"
				>
					EN
				</Link>
			</nav>
		</div>
	);
}
