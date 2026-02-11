import type { ChangeEvent } from "react";
import { IoIosClose } from "react-icons/io";

type CreateModalProps = {
  onClose: () => void;
  onCreate: () => void;

  onTitle: (e: ChangeEvent<HTMLInputElement>) => void;
  onDescription: (e: ChangeEvent<HTMLInputElement>) => void;
  onTags: (e: ChangeEvent<HTMLInputElement>) => void;
  onDeadline: (e: ChangeEvent<HTMLInputElement>) => void;

  inTitle: string;
  inDescription: string;
  inTags: string;
  inDeadline: string;
};

const CreateModal = ({
  onClose,
  onCreate,
  onTitle,
  onDescription,
  onTags,
  onDeadline,
  inTitle,
  inDescription,
  inTags,
  inDeadline,
}: CreateModalProps) => {
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-[420px] shadow-xl flex flex-col gap-6">
        {/* HEADER */}
        <div className="flex items-center justify-between">
          <p className="text-[18px] font-semibold text-slate-900">Add Task</p>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition"
          >
            <IoIosClose className="w-6 h-6" />
          </button>
        </div>

        {/* title */}
        <div className="flex flex-col gap-[6px]">
          <span className="text-xs text-slate-500">Title</span>
          <input
            className="
    w-full rounded-lg border border-zinc-300 bg-white px-4 py-2
    text-sm text-zinc-900 placeholder-zinc-400
    shadow-sm transition
    focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-100
    hover:border-zinc-400
  "
            onChange={onTitle}
            value={inTitle}
            type="text"
          />
        </div>

        {/* Description */}
        <div className="flex flex-col gap-[6px]">
          <span className="text-xs text-slate-500">Description</span>
          <input
            className="
    w-full rounded-lg border border-zinc-300 bg-white px-4 py-2
    text-sm text-zinc-900 placeholder-zinc-400
    shadow-sm transition
    focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-100
    hover:border-zinc-400
  "
            onChange={onDescription}
            value={inDescription}
            type="text"
          />
        </div>

        {/* Tags */}
        <div className="flex flex-col gap-[6px]">
          <span className="text-xs text-slate-500">Tags</span>
          <input
            className="
    w-full rounded-lg border border-zinc-300 bg-white px-4 py-2
    text-sm text-zinc-900 placeholder-zinc-400
    shadow-sm transition
    focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-100
    hover:border-zinc-400
  "
            onChange={onTags}
            value={inTags}
            type="text"
          />
        </div>

        {/* Deadline */}
        <div className="flex flex-col gap-[6px]">
          <span className="text-xs text-slate-500">Deadline</span>
          <input
            className="
    w-full rounded-lg border border-zinc-300 bg-white px-4 py-2
    text-sm text-zinc-900 placeholder-zinc-400
    shadow-sm transition
    focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-100
    hover:border-zinc-400
  "
            onChange={onDeadline}
            value={inDeadline}
            type="date"
          />
        </div>

        {/* CLOSE */}
        <button
          onClick={onCreate}
          className="py-2 rounded-lg text-sm font-medium bg-cyan-500 text-white hover:bg-cyan-600 transition active:scale-[0.97]"
        >
          Create
        </button>
      </div>
    </div>
  );
};

export default CreateModal;
