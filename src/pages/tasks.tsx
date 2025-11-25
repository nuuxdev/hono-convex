// Tasks.tsx (Hono JSX)
import { DataModel } from "@convex/_generated/dataModel";
import { DocumentByName } from "convex/server";
import { FC } from "hono/jsx";

type TasksProps = {
  tasks: DocumentByName<DataModel, "tasks">[];
};

const Tasks: FC<TasksProps> = ({ tasks }) => {
  return (
    <div>
      {tasks.map((task) => (
        <div id={task._id} key={task._id}>
          {task.text}
        </div>
      ))}
    </div>
  );
};

export default Tasks;
