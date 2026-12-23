import { createFileRoute } from "@tanstack/react-router";
import Setup from "@/components/Setup";

const websiteJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "endous.os",
  alternateName: ["endous os"],
  url: "https://endousos.lovable.app/",
});

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "endous.os – system operacyjny w przeglądarce" },
      {
        name: "description",
        content:
          "endous.os: pulpit z Chrome, Gemini i eAI oraz eChmura Studio do dokumentów, arkuszy i prezentacji.",
      },
      { property: "og:title", content: "endous.os" },
      {
        property: "og:description",
        content:
          "Pulpit endous.os z programami eChmury do dokumentów, arkuszy i prezentacji oraz pomocą eAI.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: websiteJsonLd,
      },
    ],
  }),
  component: Setup,
});
