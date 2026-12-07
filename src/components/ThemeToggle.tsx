import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { getResolvedTheme, type ThemeMode } from "../lib/theme";

function getInitialMode(): ThemeMode {
	if (typeof window === "undefined") return "auto";
	const stored = window.localStorage.getItem("theme");
	return stored === "light" || stored === "dark" || stored === "auto"
		? stored
		: "auto";
}

function applyThemeMode(mode: ThemeMode) {
	const resolved = getResolvedTheme(
		mode,
		window.matchMedia("(prefers-color-scheme: dark)").matches,
	);
	document.documentElement.classList.remove("light", "dark");
	document.documentElement.classList.add(resolved);
	if (mode === "auto") document.documentElement.removeAttribute("data-theme");
	else document.documentElement.setAttribute("data-theme", mode);
	document.documentElement.style.colorScheme = resolved;
}

export default function ThemeToggle({
	segmented = false,
}: {
	segmented?: boolean;
} = {}) {
	const [mode, setMode] = useState<ThemeMode>("auto");
	const { t } = useTranslation();
	useEffect(() => {
		const initialMode = getInitialMode();
		setMode(initialMode);
		applyThemeMode(initialMode);
	}, []);
	useEffect(() => {
		if (mode !== "auto") return;
		const media = window.matchMedia("(prefers-color-scheme: dark)");
		const onChange = () => applyThemeMode("auto");
		media.addEventListener("change", onChange);
		return () => media.removeEventListener("change", onChange);
	}, [mode]);
	function toggleMode() {
		const nextMode: ThemeMode =
			mode === "light" ? "dark" : mode === "dark" ? "auto" : "light";
		choose(nextMode);
	}
	function choose(nextMode: ThemeMode) {
		setMode(nextMode);
		applyThemeMode(nextMode);
		try {
			window.localStorage.setItem("theme", nextMode);
		} catch {
			/* use the current document mode */
		}
	}
	if (segmented) {
		return (
			// biome-ignore lint/a11y/useSemanticElements: Keep the segmented control layout while exposing a named group.
			<div
				className="pf-segment"
				role="group"
				aria-label={t("app.theme.label", { mode: t(`app.theme.${mode}`) })}
			>
				{(["auto", "light", "dark"] as const).map((m) => (
					<button
						type="button"
						key={m}
						aria-pressed={mode === m}
						title={t(`app.theme.${m}`)}
						aria-label={t(`app.theme.${m}`)}
						onClick={() => choose(m)}
					>
						<svg
							viewBox="0 0 18 18"
							width="16"
							height="16"
							aria-hidden="true"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.35"
							strokeLinecap="round"
							strokeLinejoin="round"
						>
							{m === "auto" ? (
								<>
									<rect x="2.2" y="3.2" width="13.6" height="9.6" rx="1.8" />
									<path d="M6.2 15.4h5.6M9 13v2.3" />
								</>
							) : m === "light" ? (
								<>
									<circle cx="9" cy="9" r="3.1" />
									<path d="M9 1.9v1.4m0 11.4v1.4M1.9 9h1.4m11.4 0h1.4M4 4l1 1m8 8l1 1M4 14l1-1m8-8l1-1" />
								</>
							) : (
								<path d="M15.6 10.8A6.7 6.7 0 0 1 7.2 2.4 6.7 6.7 0 1 0 15.6 10.8Z" />
							)}
						</svg>
					</button>
				))}
			</div>
		);
	}
	const label = t("app.theme.label", { mode: t(`app.theme.${mode}`) });
	return (
		<button
			type="button"
			onClick={toggleMode}
			aria-label={label}
			title={label}
			className="theme-toggle"
		>
			{t(`app.theme.${mode}`)}
		</button>
	);
}
