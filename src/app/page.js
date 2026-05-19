"use client";

import Link from "next/link";
import styles from "./page.module.css";

const AUTHOR_NAME = "Rodrigo Sousa";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.hero}>
          <h1 className={styles.title}>Bem-vindo à Minha Lista de Tarefas</h1>
          <p className={styles.subtitle}>
            Organize o seu dia de forma simples e eficiente.
          </p>
        </div>

        <div className={styles.card}>
          <p className={styles.authorLabel}>Autor</p>
          <p className={styles.authorName}>{AUTHOR_NAME}</p>

          <Link href="/todos" className={styles.btnPrimary}>
            Ir para a Lista →
          </Link>
        </div>
      </main>
    </div>
  );
}
