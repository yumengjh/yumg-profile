import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "../../components/profile/ProfilePages";
import { getPageSeo } from "../../lib/seo";
export const Route = createFileRoute("/en/works")({
	head: () =>
		getPageSeo({
			path: "/en/works",
			title: "Work",
			description: "YU-DA, Yumer, YumG Commerce, and smaller experiments",
			keywords: "YUMG, yumengjh, portfolio",
		}),
	component: () => <ProfilePage section="works" />,
});
