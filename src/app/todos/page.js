"use client";

import { useState, useEffect, useRef } from "react";
import styles from "./todos.module.css";

const TODO_MAX = 200;
const AUTHOR_NAME = "Rodrigo Sousa";

export default function TodosPage() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const isFirstRender = useRef(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("todo_list");
      if (stored) setTodos(JSON.parse(stored));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    // Skip saving on initial mount to avoid overwriting with empty array
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    localStorage.setItem("todo_list", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    const trimmed = newTodo.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: trimmed, done: false },
    ]);
    setNewTodo("");
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addTodo();
  };

  const clearAll = () => {
    if (todos.length === 0) return;
    if (window.confirm("Tem a certeza que deseja limpar todas as tarefas?")) {
      setTodos([]);
    }
  };

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.header}>
          <h1 className={styles.title}>A Minha Lista de Tarefas</h1>
          <p className={styles.userInfo}>
            Autor: {AUTHOR_NAME}
          </p>
        </div>

        <div className={styles.inputCard}>
          <div className={styles.inputRow}>
            <input
              className={styles.input}
              type="text"
              placeholder="Adicionar nova tarefa..."
              value={newTodo}
              onChange={(e) => {
                if (e.target.value.length <= TODO_MAX) setNewTodo(e.target.value);
              }}
              onKeyDown={handleKeyDown}
              maxLength={TODO_MAX}
            />
            <button
              className={styles.addBtn}
              onClick={addTodo}
              disabled={!newTodo.trim()}
            >
              +
            </button>
          </div>
          <span className={styles.counter}>
            {newTodo.length}/{TODO_MAX}
          </span>
        </div>

        <div className={styles.stats}>
          <span className={styles.stat}>
            Total: <strong>{todos.length}</strong>
          </span>
          <span className={styles.stat}>
            Concluídas: <strong>{todos.filter((t) => t.done).length}</strong>
          </span>
          <span className={styles.stat}>
            Pendentes: <strong>{todos.filter((t) => !t.done).length}</strong>
          </span>
        </div>

        {todos.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>📝</span>
            <p className={styles.emptyText}>
              A sua lista está vazia.
            </p>
            <p className={styles.emptySubtext}>
              Adicione tarefas acima para começar!
            </p>
          </div>
        ) : (
          <ul className={styles.list}>
            {todos.map((todo) => (
              <li
                key={todo.id}
                className={`${styles.item} ${todo.done ? styles.itemDone : ""}`}
              >
                <button
                  className={styles.checkBtn}
                  onClick={() => toggleTodo(todo.id)}
                  title={todo.done ? "Marcar como pendente" : "Marcar como concluída"}
                >
                  {todo.done ? "✓" : "○"}
                </button>
                <span
                  className={`${styles.itemText} ${todo.done ? styles.itemTextDone : ""}`}
                >
                  {todo.text}
                </span>
                <button
                  className={styles.deleteBtn}
                  onClick={() => deleteTodo(todo.id)}
                  title="Eliminar tarefa"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}

        {todos.length > 0 && (
          <button className={styles.clearBtn} onClick={clearAll}>
            Limpar Tudo
          </button>
        )}
      </main>
    </div>
  );
}
