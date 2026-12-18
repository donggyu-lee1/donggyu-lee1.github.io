import { publications } from "./research";

export const personalUrl = "https://donggyu-lee1.github.io/";
const labUrl = "https://econai.kaist.ac.kr/";
const personId = `${personalUrl}#person`;

export const profileDescription =
  "Donggyu Lee (이동규) is a Ph.D. student at KAIST Graduate School of Data Science " +
  "and a member of econai@kaist. He studies economic reasoning in language models, " +
  "AI agents in markets, and satellite-based measurement of economic activity.";

function identityEntities(): Record<string, unknown>[] {
  return [
    {
      "@type": "Person",
      "@id": personId,
      name: "Donggyu Lee",
      alternateName: "이동규",
      url: personalUrl,
      description: profileDescription,
      jobTitle: "Ph.D. student in Data Science",
      image: `${personalUrl}assets/profile.jpg`,
      email: "mailto:donggyu.lee@kaist.ac.kr",
      sameAs: [
        "https://scholar.google.co.kr/citations?user=fp4h9-kAAAAJ&hl=en",
        "https://github.com/donggyu-lee1",
        "https://www.linkedin.com/in/donggyu-lee-65784b21b"
      ],
      affiliation: [
        { "@id": `${personalUrl}#kaist-gsds` },
        { "@id": `${labUrl}#organization` }
      ],
      knowsAbout: [
        "Large language models",
        "Economic causal reasoning",
        "AI agents and markets",
        "Satellite imagery",
        "Computational social science"
      ]
    },
    {
      "@type": "CollegeOrUniversity",
      "@id": "https://www.kaist.ac.kr/#organization",
      name: "KAIST",
      url: "https://www.kaist.ac.kr/"
    },
    {
      "@type": "Organization",
      "@id": `${personalUrl}#kaist-gsds`,
      name: "KAIST Graduate School of Data Science",
      parentOrganization: { "@id": "https://www.kaist.ac.kr/#organization" }
    },
    {
      "@type": "Organization",
      "@id": `${labUrl}#organization`,
      name: "econai@kaist",
      alternateName: "Economic Progress and AI Research Group",
      url: labUrl,
      parentOrganization: { "@id": "https://www.kaist.ac.kr/#organization" }
    }
  ];
}

export function getProfileGraph(): Record<string, unknown> {
  const articles = publications.map((paper) => {
    const url = paper.href;
    return {
      "@type": "ScholarlyArticle",
      "@id": `${url}#article`,
      name: paper.title,
      headline: paper.title,
      url,
      description: paper.summary,
      inLanguage: "en",
      author: paper.authors.split(", ").map((name) =>
        name === "Donggyu Lee"
          ? { "@id": personId }
          : { "@type": "Person", name }
      ),
      ...(paper.status === "Preprint" ? { creativeWorkStatus: "Preprint" } : {
        publication: { "@type": "PublicationEvent", name: paper.venue }
      }),
      ...(paper.projectUrl && { mainEntityOfPage: paper.projectUrl }),
      ...(paper.preprintUrl && { workExample: { "@type": "ScholarlyArticle", url: paper.preprintUrl } })
    };
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      ...identityEntities(),
      {
        "@type": "ProfilePage",
        "@id": `${personalUrl}#webpage`,
        url: personalUrl,
        name: "Donggyu Lee (이동규) | AI, Economics & Society · KAIST",
        description: profileDescription,
        inLanguage: "en",
        mainEntity: { "@id": personId },
        mentions: { "@id": `${personalUrl}#work` }
      },
      ...articles,
      {
        "@type": "ItemList",
        "@id": `${personalUrl}#work`,
        name: "Selected research by Donggyu Lee",
        itemListElement: articles.map((article, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: { "@id": article["@id"] }
        }))
      }
    ]
  };
}

export function serializeStructuredData(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
