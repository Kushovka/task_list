import clsx from "clsx";
import Tags from "./Tags";
import { FaRegTrashAlt } from "react-icons/fa";

type TaskCardProps = {
  title: string;
  description?: string;
  tags: string[];
  status: string;
  deadline?: string;
  id: number;
  handleComplete: (id: number) => void;
  handleDelete: (id: number) => void;
};

const TaskCard = ({
  title,
  id,
  description,
  tags,
  status,
  deadline,
  handleComplete,
  handleDelete,
}: TaskCardProps) => {
  const isExp = deadline && new Date(deadline).getTime() < Date.now();
  const isActive = status === "in_progress";
  return (
    <section
      className={clsx(
        "flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:shadow-md",

        isExp && isActive && "border-red-400 bg-red-50",

        !isExp && isActive && "border-orange-300 bg-orange-50",

        status === "done" && "border-green-300 bg-green-50",
      )}
    >
      {/* Title */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-zinc-900">{title}</h3>
        <button onClick={() => handleDelete(id)}>
          <FaRegTrashAlt className="w-5 h-5 hover:text-red-400 transition-colors duration-300" />
        </button>
      </div>

      {/* Description */}
      {description && <p className="text-sm text-zinc-600">{description}</p>}

      {/* Tags + status */}
      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Tags key={tag} name={tag} />
          ))}
        </div>

        <span
          className={clsx(
            "rounded-full  px-2 py-1 text-xs font-medium ",
            status === "in_progress"
              ? "bg-orange-100 text-orange-600"
              : "bg-green-200 text-green-600",
          )}
        >
          {status}
        </span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-zinc-100 pt-2">
        <span className="text-sm text-zinc-500">
          {deadline ? `Deadline: ${deadline}` : "No deadline"}
        </span>

        <button
          onClick={() => handleComplete(id)}
          className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700 active:scale-95"
        >
          Complete
        </button>
      </div>
    </section>
  );
};

export default TaskCard;
