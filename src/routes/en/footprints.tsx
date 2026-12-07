import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "../../components/profile/ProfilePages";
import { getPageSeo } from "../../lib/seo";
export const Route = createFileRoute("/en/footprints")({
	head: () =>
		getPageSeo({
			path: "/en/footprints",
			title: "Footprints",
			description: "A timeline of Mengliyu Xin’s development practice",
			keywords: "YUMG, yumengjh, portfolio",
		}),
	component: () => <ProfilePage section="footprints" />,
});
