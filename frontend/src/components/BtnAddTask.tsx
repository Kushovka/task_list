import { MdClose } from "react-icons/md";

type BtnAddTaskProps = {
  open: (value: boolean) => void;
};

const BtnAddTask = ({ open }: BtnAddTaskProps) => {
  return (
    <button
      onClick={() => open(true)}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-cyan-500 text-white shadow-lg transition hover:bg-cyan-600 active:scale-95"
    >
      <MdClose className="rotate-45 text-xl" />
    </button>
  );
};

export default BtnAddTask;
