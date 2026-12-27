import { redirect, useFetcher, type ActionFunctionArgs } from "react-router";
import { db } from "~/db";
import { notes } from "~/db/schema";

export function meta() {
  return [{ title: "Create" }];
}

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();

  const title = String(formData.get("title"));
  const content = String(formData.get("content"));

  await db.insert(notes).values({ title, content, image: null });

  return redirect("/home");
}

export default function CreatePage() {
  const { Form, state } = useFetcher();
  const isLoading = state === "submitting";
  return (
    <main>
      <Form method="POST">
        <fieldset disabled={isLoading} className="flex flex-col gap-5">
          <input
            required
            name="title"
            placeholder="note title...."
            className="w-full py-2 px-4 border-b border-b-white/25 outline-none"
          />
          <input
            required
            name="content"
            placeholder="write something here..."
            className="w-full h-40 resize-none p-4 border-b border-b-white/25 outline-none"
          />
          <button type="submit" className="w-full btn btn-accent">
            {isLoading ? <span className="loading loading-sm" /> : null}
            Submit
          </button>
        </fieldset>
      </Form>
    </main>
  );
}
