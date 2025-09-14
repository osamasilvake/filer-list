// data/actions/task.ts
'use server';

import { prisma } from '@/db';
import { revalidatePath } from 'next/cache';

export async function createTask(formData: FormData) {
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const categoryId = Number(formData.get('categoryId'));

  // TODO: replace with real project id (not hardcoded)
  const projectId = 'b3876ae0-bdbf-4c04-8230-85d3a6da15e9';

  await prisma.task.create({
    data: {
      title,
      description,
      categoryId,
      projectId,
    },
  });

  revalidatePath('/tasks'); // revalidates parent
  revalidatePath('/tasks/todo'); // revalidate specific tab if needed
  revalidatePath('/tasks/progress');
  revalidatePath('/tasks/done');
}
