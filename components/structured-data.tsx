import { siteUrl, profileDescription } from "@/lib/site";

export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Mohammad Anzar Akhtar",
    jobTitle: "AI/ML Engineer & Full-Stack Developer",
    description: profileDescription,
    url: siteUrl,
    email: "anzar0904@gmail.com",
    nationality: "Indian",
    gender: "Male",
    address: {
      "@type": "PostalAddress",
      addressCountry: "India",
      addressLocality: "Lucknow",
    },
    sameAs: [
      "https://www.linkedin.com/in/anzar-akhtar-b25397343",
      "https://github.com/Anzar0904",
    ],
    knowsAbout: [
      "Python",
      "PyTorch",
      "Scikit-learn",
      "FastAPI",
      "Next.js",
      "React",
      "PostgreSQL",
      "SQLite",
      "AI Agents",
      "REST API design",
    ],
    alumniOf: [
      {
        "@type": "EducationalOrganization",
        name: "IILM University, Greater Noida",
        description: "Bachelor of Technology - BTech, Computer Science & Engineering, 2024–2028",
      },
    ],
    hasOccupation: {
      "@type": "Occupation",
      name: "AI/ML Engineer & Full-Stack Developer",
      description:
        "Building end-to-end systems across machine learning, backend services, and React interfaces",
      skills: ["Python", "PyTorch", "FastAPI", "Next.js", "React", "SQL"],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\u003c") }}
    />
  );
}
