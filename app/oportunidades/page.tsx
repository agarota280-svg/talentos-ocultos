
"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";

const opportunities = [
  {
    id: "1",
    title: "Jovem Aprendiz",
    category: "Emprego",
    location: "São Paulo",
    mode: "Presencial",
    description: "Uma oportunidade para iniciar sua carreira."
  },
  {
    id: "2",
    title: "Concurso de Arte",
    category: "Arte",
    location: "Online",
    mode: "Remoto",
    description: "Mostre sua criatividade e participe."
  },
  {
    id: "3",
    title: "Curso de Tecnologia",
    category: "Educação",
    location: "Online",
    mode: "Remoto",
    description: "Desenvolva novas habilidades digitais."
  },
  {
    id: "4",
    title: "Projeto de Fotografia",
    category: "Arte",
    location: "Piracicaba",
    mode: "Presencial",
    description: "Compartilhe seu olhar artístico."
  }
];

export default function Oportunidades() {
  const [category, setCategory] = useState("Todas");
  const [search, setSearch] = useState("");

  const filtered = opportunities.filter((item) => {
    const matchesCategory =
      category === "Todas" || item.category === category;

    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main>
      <Header />

      <section style={{ padding: "45px 6%" }}>
        <h1 style={{ fontSize: "36px", color: "#713653" }}>
          Explore oportunidades
        </h1>

        <p style={{ margin: "12px 0 25px", color: "#777" }}>
          Encontre oportunidades que combinam com você.
        </p>

        <input
          placeholder="Pesquisar oportunidades..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "15px",
            border: "1px solid #ddd",
            borderRadius: "12px",
            marginBottom: "20px"
          }}
        />

        <div style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "30px"
        }}>
          {["Todas", "Emprego", "Arte", "Educação"].map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              style={{
                padding: "10px 17px",
                borderRadius: "20px",
                border: "none",
                background: category === item ? "#9b4775" : "#f3e5ed",
                color: category === item ? "#fff" : "#713653"
              }}
            >
              {item}
            </button>
          ))}
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "20px"
        }}>
          {filtered.map((item) => (
            <article key={item.id} style={{
              background: "#fff",
              padding: "23px",
              border: "1px solid #eee",
              borderRadius: "16px"
            }}>
              <span style={{ color: "#9b4775", fontWeight: "bold" }}>
                {item.category}
              </span>

              <h2 style={{ margin: "12px 0" }}>
                {item.title}
              </h2>

              <p style={{ color: "#777", marginBottom: "12px" }}>
                {item.location} · {item.mode}
              </p>

              <p>{item.description}</p>

              <Link
                href={`/oportunidades/${item.id}`}
                style={{
                  display: "inline-block",
                  marginTop: "18px",
                  color: "#9b4775",
                  fontWeight: "bold"
                }}
              >
                Ver detalhes →
              </Link>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p>Nenhuma oportunidade encontrada.</p>
        )}
      </section>
    </main>
  );
}
