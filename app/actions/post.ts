import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createPost(title: string, content: string) {
  "use server";

  await prisma.post.create({
    data: {
      title,
      content,
    },
  });

  revalidatePath("/");
}

export async function deletePost(id: number) {
  "use server";

  await prisma.post.delete({
    where: { id },
  });

  revalidatePath("/");
}

export async function updatePost(id: number, title: string) {
  "use server";

  await prisma.post.update({
    where: { id },
    data: { title },
  });

  revalidatePath("/");
}
