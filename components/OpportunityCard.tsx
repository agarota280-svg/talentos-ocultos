
import Link from "next/link";

export type Opportunity = {
  id: string;
  title: string;
  project_name: string;
  category: string;
  location: string;
  work_mode: string;
  compensation: string;
  description: string;
  deadline: string;
  accent: string;
};

export default function OpportunityCard({
  opportunity
}: {
  opportunity: Opportunity;
}) {
  return (
    <article style={{
      background: "#fff",
      padding: "24px",
      borderRadius: "18px",
      border: "1px solid #eee",
      boxShadow: "0 4px 18px #00000008"
    }}>
      <span style={{
        color: "#a34d7d",
        fontWeight: "700",
        fontSize: "13px"
      }}>
        {opportunity.category}
      </span>

      <h3 style={{
        margin: "12px 0",
        fontSize: "21px"
      }}>
        {opportunity.title}
      </h3>

      <p>{opportunity.project_name}</p>

      <p style={{ margin: "12px 0", color: "#777" }}>
        {opportunity.location} · {opportunity.work_mode}
      </p>

      <p>{opportunity.description}</p>

      <p style={{ margin: "14px 0", fontWeight: "600" }}>
        {opportunity.compensation}
      </p>

      <Link
        href={`/oportunidades/${opportunity.id}`}
        style={{
          display: "inline-block",
          background: "#a34d7d",
          color: "#fff",
          padding: "12px 20px",
          borderRadius: "10px",
          marginTop: "10px"
        }}
      >
        Ver oportunidade
      </Link>
    </article>
  );
}
