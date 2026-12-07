import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "../../components/profile/ProfilePages";
import { getPageSeo } from "../../lib/seo";
export const Route = createFileRoute("/en/explore")({
	head: () =>
		getPageSeo({
			path: "/en/explore",
			title: "Explore",
			description: "Agents, MCP, Skills, and developer tooling",
			keywords: "YUMG, yumengjh, portfolio",
		}),
	component: () => <ProfilePage section="explore" />,
});
