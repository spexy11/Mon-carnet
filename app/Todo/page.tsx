import Button from "@/app/components/Button";
import Field from "@/app/components/Field";
import { createTask, deleteTask, getTasks, toggleTask } from "@/lib/tasks";
import Link from "next/link";
import { Suspense } from "react";

export default function TodoPage() {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Mes tâches</h1>

      {/* CREATE */}
      <form
        action={createTask}
        className="mb-6 flex flex-col gap-2 md:flex-row md:items-end"
      >
        <Field
          label="Nouvelle tâche"
          name="title"
          required
          className="flex-1"
        />
        <Button type="submit">Ajouter</Button>
      </form>

      <Suspense fallback={<p>Chargement…</p>}>
        <TaskList />
      </Suspense>
    </>
  );
}

// Sans "use cache", la requête est faite à chaque visite (jamais au build)
async function TaskList() {
  const tasks = await getTasks();

  return (
    <>
      {tasks.length === 0 && <p>Aucune tâche pour le moment.</p>}

      {/* READ */}
      <ul className="flex flex-col gap-2">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex flex-wrap items-center gap-2 rounded border border-slate-300 p-2 dark:border-slate-700"
          >
            {/* UPDATE : cocher / décocher */}
            <form action={toggleTask.bind(null, task.id)}>
              <button type="submit" className="text-xl">
                {task.done ? "✅" : "⬜"}
              </button>
            </form>

            <span
              className={`flex-1 ${task.done ? "text-slate-400 line-through" : ""}`}
            >
              {task.title}
            </span>

            {/* UPDATE : renommer */}
            <Link href={`/todo/edit/${task.id}`} className="underline">
              Modifier
            </Link>

            {/* DELETE */}
            <form action={deleteTask.bind(null, task.id)}>
              <Button type="submit">Supprimer</Button>
            </form>
          </li>
        ))}
      </ul>
    </>
  );
}
