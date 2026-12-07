import { createFileRoute } from "@tanstack/react-router";
import { CardLab } from "../../components/card-lab/CardLab";
import { getPageSeo, getWebPageSchema } from "../../lib/seo";

const title = "Mengliyu Xin · Portfolio";
const description =
	"Personal website of Mengliyu Xin, a developer exploring the web and applied AI.";

export const Route = createFileRoute("/en/")({
	head: () => ({
		...getPageSeo({
			path: "/en",
			title,
			description,
			keywords: "yumg, yumengjh, badge design, 鱼梦江湖",
		}),
		scripts: [
			{
				type: "application/ld+json",
				children: getWebPageSchema({ path: "/en", title, description }),
			},
		],
	}),
	component: () => <CardLab en />,
});
