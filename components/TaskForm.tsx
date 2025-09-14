import { createTask } from '@/data/actions/task';

const CATEGORIES = [
  { id: 0, name: 'Infrastructure' },
  { id: 1, name: 'Frontend' },
  { id: 2, name: 'Backend' },
  { id: 3, name: 'Testing' },
  { id: 4, name: 'Design' },
];

export function TaskForm() {
  return (
    <form action={createTask} className="space-y-4 rounded border p-4">
      <div>
        <label className="mb-1 block">Title</label>
        <input type="text" name="title" required className="w-full rounded border px-3 py-2" />
      </div>

      <div>
        <label className="mb-1 block">Description</label>
        <textarea name="description" className="w-full rounded border px-3 py-2" />
      </div>

      <div>
        <label className="mb-1 block">Category</label>
        <select name="categoryId" className="w-full rounded border px-3 py-2" required>
          <option value="">Select category</option>
          {CATEGORIES.map(cat => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className="rounded bg-blue-600 px-4 py-2 text-white">
        Create Task
      </button>
    </form>
  );
}
