import type {TaskModel} from "../Model/TaskModel.ts";
import classes from "./components.module.css";
import clsx from "clsx";

interface Props {
  task: TaskModel
  deleteTask?: (taskId: string) => void
  select?: () => void
  markAsComplete: (taskId: string) => void
}

export function Task({task, deleteTask, select, markAsComplete}: Props) {
  return (
    <div className={clsx(classes.task, task.isComplete && classes.complete)}>
      <div className={classes.taskLabel}>{task.name}</div>
      <div className={classes.taskLabel}>{task.description}</div>
      <div style={{display: "flex", justifyContent: "center", flexDirection: "column", gap: "5px"}}>
        {deleteTask &&
          <button className={classes.button} onClick={() => {
            deleteTask(task.id);
          }}>Delete</button>
        }
        {select &&
          <button onClick={select} className={classes.button}>
            Select as current task
          </button>
        }
        <button className={classes.button} onClick={() => {markAsComplete(task.id)}}>
          Mark as {task.isComplete ? "incomplete" : "complete"}
        </button>
      </div>
    </div>
  )
}