import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "../components/profile/ProfilePages";
import { getPageSeo } from "../lib/seo";
export const Route = createFileRoute("/footprints")({
	head: () =>
		getPageSeo({
			path: "/footprints",
			title: "足迹",
			description: "鱼梦江湖的开发足迹",
			keywords: "YUMG, yumengjh, portfolio",
		}),
	component: () => <ProfilePage section="footprints" />,
});
