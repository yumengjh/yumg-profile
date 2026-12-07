import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "../../components/profile/ProfilePages";
import { getPageSeo } from "../../lib/seo";
export const Route = createFileRoute("/en/about")({
	head: () =>
		getPageSeo({
			path: "/en/about",
			title: "About",
			description: "Front-end / full-stack developer exploring applied AI",
			keywords: "YUMG, yumengjh, portfolio",
		}),
	component: () => <ProfilePage section="about" />,
});
