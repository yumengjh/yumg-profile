import { createFileRoute } from "@tanstack/react-router";
import { CardLab } from "../components/card-lab/CardLab";
import { getPageSeo, getWebPageSchema } from "../lib/seo";

const title = "鱼梦江湖 · 个人主页";
const description =
	"鱼梦江湖的个人网站，记录 Web 开发、独立项目和 AI 应用探索。";

export const Route = createFileRoute("/")({
	head: () => ({
		...getPageSeo({
			path: "/",
			title,
			description,
			keywords: "yumg, yumengjh, badge design, 鱼梦江湖",
		}),
		scripts: [
			{
				type: "application/ld+json",
				children: getWebPageSchema({ path: "/", title, description }),
			},
		],
	}),
	component: () => <CardLab />,
});
