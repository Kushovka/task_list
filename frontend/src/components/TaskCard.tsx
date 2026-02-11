import Tags from "./Tags";

type TaskCardProps = {
  title: string;
  description?: string;
  tags: string[];
  status: string;
  deadline?: string;
};

const TaskCard = ({
  title,
  description,
  tags,
  status,
  deadline,
}: TaskCardProps) => {
  return (
    <section className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      {/* Title */}
      <h3 className="text-lg font-semibold text-zinc-900">{title}</h3>

      {/* Description */}
      {description && <p className="text-sm text-zinc-600">{description}</p>}

      {/* Tags + status */}
      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Tags key={tag} name={tag} />
          ))}
        </div>

        <span className="rounded-full bg-orange-100 px-2 py-1 text-xs font-medium text-orange-600">
          {status}
        </span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-zinc-100 pt-2">
        <span className="text-xs text-zinc-500">
          {deadline ? `Deadline: ${deadline}` : "No deadline"}
        </span>

        <button className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700 active:scale-95">
          Complete
        </button>
      </div>
    </section>
  );
};

export default TaskCard;
