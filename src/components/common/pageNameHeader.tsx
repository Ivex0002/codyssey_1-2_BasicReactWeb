export function PageNameHeader({ name }: { name: string }) {
  return (
    <div className="mb-5 ml-3 flex items-center">
      <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
        {name}
      </span>
    </div>
  );
}
