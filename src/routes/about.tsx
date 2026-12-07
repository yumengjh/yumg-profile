import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "../components/profile/ProfilePages";
import { getPageSeo } from "../lib/seo";
export const Route = createFileRoute("/about")({
	head: () =>
		getPageSeo({
			path: "/about",
			title: "关于我",
			description: "前端 / 全栈开发者 · AI 应用探索",
			keywords: "YUMG, yumengjh, portfolio",
		}),
	component: () => <ProfilePage section="about" />,
});
