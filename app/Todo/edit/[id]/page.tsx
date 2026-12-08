import Button from "@/app/components/Button";
import Field from "@/app/components/Field";
import { editTask, getTask } from "@/lib/Tasks";
import Link from "next/link";
import { Suspense } from "react";

type EditTaskPageProps = {
  params: Promise<{ id: string }>;
};

export default function EditTaskPage(props: EditTaskPageProps) {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Modifier la tâche</h1>

      <Suspense fallback={<p>Chargement…</p>}>
        <EditForm params={props.params} />
      </Suspense>

      <Link href="/Todo" className="mt-4 inline-block underline">
        Annuler
      </Link>
    </>
  );
}

// params + requête BDD = données de requête → doivent être dans un <Suspense>
async function EditForm(props: EditTaskPageProps) {
  const id = (await props.params).id;
  const task = await getTask(id);

  if (!task) {
    return <p>Tâche introuvable.</p>;
  }

  return (
    <form
      key={`${task.id}-${task.title}`}
      action={editTask}
      className="flex flex-col gap-4"
    >
      <input type="hidden" name="id" value={task.id} />
      <Field label="Titre" name="title" defaultValue={task.title} required />
      <Button type="submit">Enregistrer</Button>
    </form>
  );
}
