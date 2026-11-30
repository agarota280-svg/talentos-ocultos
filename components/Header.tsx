
"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header style={{
      padding: "20px 5%",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "#fff",
      borderBottom: "1px solid #eee"
    }}>
      <Link href="/" style={{
        fontSize: "23px",
        fontWeight: "800",
        color: "#9b4775"
      }}>
        Talentos Ocultos
      </Link>

      <nav style={{
        display: "flex",
        gap: "18px",
        alignItems: "center",
        flexWrap: "wrap"
      }}>
        <Link href="/">Início</Link>
        <Link href="/oportunidades">Oportunidades</Link>
        <Link href="/aprender">Aprender</Link>
        <Link href="/login">Entrar</Link>
        <Link href="/cadastro">Cadastrar</Link>
      </nav>
    </header>
  );
}
