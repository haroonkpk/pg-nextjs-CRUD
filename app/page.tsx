import prisma from "@/lib/prisma";
import { createPost, deletePost, updatePost } from "./actions/post";

export default async function Home() {
  const Posts = await prisma.post.findMany({
    orderBy: {
      id: "desc",
    },
  });

  return (
    <div className="min-h-screen w-full px-4 py-6">
      {/* CREATE SECTION */}
      <div className="w-full max-w-md mx-auto">
        <h1 className="text-xl font-semibold mb-4">Create New Post</h1>

        <form
          action={async (FormData: FormData) => {
            "use server";
            const title = FormData.get("title") as string;
            const content = FormData.get("content") as string;
            await createPost(title, content);
          }}
          className="flex flex-col gap-4"
        >
          <input
            type="text"
            name="title"
            placeholder="Enter title"
            className="w-full border px-3 py-2 outline-none"
          />

          <textarea
            name="content"
            placeholder="Enter content"
            rows={4}
            className="w-full border px-3 py-2 outline-none resize-none"
          />

          <button type="submit" className="w-full bg-green-600 text-white py-2">
            Create
          </button>
        </form>
      </div>

      {/* POSTS LIST */}
      <div className="w-full max-w-md mx-auto mt-10 space-y-6">
        {Posts.map((post) => (
          <div key={post.id} className="border p-4 flex flex-col gap-3">
            <div>
              <div className="text-lg font-medium">{post.title}</div>
              <div className="text-sm text-gray-600 mt-1">{post.content}</div>
            </div>

            {/* UPDATE FORM */}
            <form
              action={async (formData: FormData) => {
                "use server";
                const title = formData.get("title") as string;
                await updatePost(post.id, title);
              }}
              className="flex flex-col gap-2"
            >
              <input
                type="text"
                name="title"
                placeholder="Update title"
                className="border px-3 py-2 outline-none"
              />

              <button type="submit" className="bg-yellow-600 text-white py-2">
                Update
              </button>
            </form>

            {/* DELETE */}
            <form
              action={async () => {
                "use server";
                await deletePost(post.id);
              }}
            >
              <button
                type="submit"
                className="w-full bg-red-600 text-white py-2"
              >
                Delete
              </button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
