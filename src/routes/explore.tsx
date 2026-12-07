import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "../components/profile/ProfilePages";
import { getPageSeo } from "../lib/seo";
export const Route = createFileRoute("/explore")({
	head: () =>
		getPageSeo({
			path: "/explore",
			title: "探索",
			description: "Agent、MCP、Skills 和开发工具",
			keywords: "YUMG, yumengjh, portfolio",
		}),
	component: () => <ProfilePage section="explore" />,
});
