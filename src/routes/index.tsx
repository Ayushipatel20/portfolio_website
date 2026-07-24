import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "@/components/Portfolio";
import { getPortfolioData } from "@/lib/portfolio-actions";

export const Route = createFileRoute("/")({
  loader: async () => {
    return await getPortfolioData();
  },
  head: () => ({
    meta: [
      { title: "Ayushi Patel — AI & ML Engineer · Full Stack Developer" },
      { name: "description", content: "Portfolio of Ayushi Patel — AI/ML engineer and full-stack developer based in Ahmedabad, India. Featured projects, experience, and contact." },
      { property: "og:title", content: "Ayushi Patel — AI & ML Engineer" },
      { property: "og:description", content: "AI-powered applications and modern web solutions that solve real-world problems." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => {
    const data = Route.useLoaderData();
    return (
      <Portfolio
        initialProjects={data.projects}
        initialCertificates={data.certificates}
      />
    );
  },
});
