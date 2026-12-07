import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "../components/profile/ProfilePages";
import { getPageSeo } from "../lib/seo";
export const Route = createFileRoute("/works")({
	head: () =>
		getPageSeo({
			path: "/works",
			title: "作品",
			description: "鱼搭、Yumer、YumG Commerce 与杂项实验",
			keywords: "YUMG, yumengjh, portfolio",
		}),
	component: () => <ProfilePage section="works" />,
});
