import { desc } from "drizzle-orm";
import { DateTime } from "luxon";
import { data, Link, useLoaderData } from "react-router";
import { db } from "~/db";
import { notes } from "~/db/schema";

export function meta() {
  return [{ title: "Home" }];
}
export async function loader() {
  const notesData = await db
    .select()
    .from(notes)
    .orderBy(desc(notes.createdAt));

  return data(notesData);
}
export default function Home() {
  const notes = useLoaderData<typeof loader>();
  return (
    <main>
      <section className="flex items-center justify-between">
        <h1 className="font-bold text-2xl">Home</h1>
        <Link to={"/create"} className="btn btn-sm btn-accent">
          Create
        </Link>
      </section>
      <section className="py-5">
        {notes.length > 0 ? (
          <div className="flex flex-col gap-5">
            {notes.map((note) => (
              <Link
                to={`/note/${note.id}`}
                key={note.id}
                className="w-full h-52 bg-white/10 rounded-md p-5 flex flex-col justify-between"
              >
                <div>
                  <h3 className="mb-4 font-semibold">{note.title}</h3>
                  <p className="text-white/50 line-clamp-3 whitespace-pre-line">
                    {note.content}
                  </p>
                </div>
                <span className="text-sm text-white/25">
                  {DateTime.fromJSDate(note.createdAt).toRelative()}
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <i>U don't have any notes yet</i>
        )}
      </section>
    </main>
  );
}
