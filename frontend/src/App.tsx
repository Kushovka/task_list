import axios from "axios";
import { useEffect, useState } from "react";
import BtnAddTask from "./components/BtnAddTask";
import CreateModal from "./components/CreateModal";
import TaskCard from "./components/TaskCard";

type TaskItem = {
  id: number;
  title: string;
  description: string;
  status: string;
  tags: string[];
  deadline: string;
};

const App = () => {
  const [openModal, setOpenModal] = useState(false);

  const [tasks, setTasks] = useState<TaskItem[]>([]);

  const [inputTitle, setInputTitle] = useState("");
  const [inputDescription, setInputDescription] = useState("");
  const [inputTags, setInputTags] = useState("");
  const [inputDeadline, setInputDeadline] = useState("");

  const handleCreateTask = async () => {
    try {
      await axios.post("http://localhost:8001/tasks/", {
        title: inputTitle,
        description: inputDescription,
        tags: inputTags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        deadline: inputDeadline,
      });

      const res = await axios.get("http://localhost:8001/tasks/");
      setTasks(res.data);

      setInputTitle("");
      setInputDescription("");
      setInputTags("");
      setInputDeadline("");
    } catch (err) {}
  };

  useEffect(() => {
    const getTasks = async () => {
      try {
        const res = await axios.get("http://localhost:8001/tasks/");
        setTasks(res.data);
      } catch (err) {}
    };
    getTasks();
  }, []);

  const handleComplete = async (id: number) => {
    try {
      await axios.patch(`http://localhost:8001/tasks/${id}/complete`);
      const res = await axios.get("http://localhost:8001/tasks/");
      setTasks(res.data);
    } catch (err) {}
  };

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`http://localhost:8001/tasks/${id}`);
      const res = await axios.get("http://localhost:8001/tasks/");
      setTasks(res.data);
    } catch (err) {}
  };

  return (
    <main className="px-10 py-10">
      <div className="text-center text-[40px] pb-[20px]">TASK LIST</div>
      <div className="grid grid-cols-4 gap-5">
        {tasks.map((task) => (
          <div key={task.id}>
            <TaskCard
              title={task.title}
              id={task.id}
              description={task.description}
              tags={task.tags}
              deadline={task.deadline}
              status={task.status}
              handleComplete={handleComplete}
              handleDelete={handleDelete}
            />
          </div>
        ))}
      </div>
      <BtnAddTask open={setOpenModal} />
      {openModal && (
        <CreateModal
          onClose={() => setOpenModal(false)}
          onCreate={() => {
            handleCreateTask();
            setOpenModal(false);
          }}
          onTitle={(e) => setInputTitle(e.target.value)}
          onDescription={(e) => setInputDescription(e.target.value)}
          onTags={(e) => setInputTags(e.target.value)}
          onDeadline={(e) => setInputDeadline(e.target.value)}
          inTitle={inputTitle}
          inDescription={inputDescription}
          inTags={inputTags}
          inDeadline={inputDeadline}
        />
      )}
    </main>
  );
};

export default App;
