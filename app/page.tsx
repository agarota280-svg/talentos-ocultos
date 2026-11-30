
import Link from "next/link";
import Header from "@/components/Header";
import OpportunityCard, {
  Opportunity
} from "@/components/OpportunityCard";

const opportunities: Opportunity[] = [
  {
    id: "1",
    title: "Jovem Aprendiz",
    project_name: "Projeto Primeiro Passo",
    category: "Emprego",
    location: "São Paulo",
    work_mode: "Presencial",
    compensation: "Bolsa a combinar",
    description: "Uma oportunidade para começar sua trajetória profissional.",
    deadline: "A definir",
    accent: "#a34d7d"
  },
  {
    id: "2",
    title: "Concurso de Arte",
    project_name: "Arte em Movimento",
    category: "Arte",
    location: "Online",
    work_mode: "Remoto",
    compensation: "Premiação",
    description: "Mostre sua criatividade e compartilhe seu talento.",
    deadline: "A definir",
    accent: "#d58b55"
  },
  {
    id: "3",
    title: "Curso de Tecnologia",
    project_name: "Futuro Digital",
    category: "Educação",
    location: "Online",
    work_mode: "Remoto",
    compensation: "Gratuito",
    description: "Aprenda novas habilidades e desenvolva seu potencial.",
    deadline: "A definir",
    accent: "#658b9e"
  }
];

export default function Home() {
  return (
    <main>
      <Header />

      <section style={{
        padding: "75px 6%",
        background: "#f8e8f0",
        textAlign: "center"
      }}>
        <h1 style={{
          fontSize: "clamp(36px, 6vw, 58px)",
          color: "#713653",
          marginBottom: "20px"
        }}>
          Seu talento merece ser descoberto.
        </h1>

        <p style={{
          fontSize: "18px",
          maxWidth: "650px",
          margin: "0 auto 28px"
        }}>
          Encontre oportunidades, mostre suas habilidades
          e descubra possibilidades para o seu futuro.
        </p>

        <Link href="/oportunidades" style={{
          display: "inline-block",
          padding: "15px 25px",
          background: "#9b4775",
          color: "#fff",
          borderRadius: "12px",
          fontWeight: "bold"
        }}>
          Explorar oportunidades
        </Link>
      </section>

      <section style={{ padding: "55px 6%" }}>
        <h2 style={{
          fontSize: "30px",
          marginBottom: "12px"
        }}>
          Oportunidades em destaque
        </h2>

        <p style={{
          color: "#777",
          marginBottom: "28px"
        }}>
          Descubra novas chances de desenvolver seus talentos.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "22px"
        }}>
          {opportunities.map((opportunity) => (
            <OpportunityCard
              key={opportunity.id}
              opportunity={opportunity}
            />
          ))}
        </div>
      </section>

      <section style={{
        padding: "55px 6%",
        background: "#fff1e9",
        textAlign: "center"
      }}>
        <h2 style={{ fontSize: "28px", marginBottom: "15px" }}>
          Todo talento tem valor.
        </h2>

        <p style={{ marginBottom: "24px" }}>
          Cadastre-se e comece a construir novas possibilidades.
        </p>

        <Link href="/cadastro" style={{
          display: "inline-block",
          padding: "14px 25px",
          background: "#9b4775",
          color: "#fff",
          borderRadius: "12px"
        }}>
          Criar minha conta
        </Link>
      </section>

      <footer style={{
        padding: "25px",
        textAlign: "center",
        color: "#777"
      }}>
        © 2026 Talentos Ocultos. Todos os direitos reservados.
      </footer>
    </main>
  );
}
