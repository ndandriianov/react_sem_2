import {TaskModel} from "../Model/TaskModel.ts";
import {Task} from "./Task.tsx";
import {useRef, useState} from "react";
import classes from './components.module.css'
import '../index.css'
import * as React from "react";

export function TaskList() {
  const [taskList, setTaskList] = useState<TaskModel[]>([]);
  const [name, setName] = useState<string>("");
  const [description, setDescription] = useState<string>("");

  const [currentTask, setCurrentTask] = useState<TaskModel | undefined>(undefined);
  const prevTask = useRef<TaskModel | undefined>(undefined);
  const nameInput = useRef<HTMLInputElement>(null);
  const descriptionInput = useRef<HTMLInputElement>(null);

  const deletedTaskConst = new TaskModel("deleted", "")


  const handleSelection = (task: TaskModel) => {
    if (task.id === currentTask?.id) return;
    prevTask.current = currentTask;
    setCurrentTask(task);
  }

  const handleDelete = (taskId: string) => {
    if (currentTask?.id === taskId) setCurrentTask(deletedTaskConst);
    if (prevTask.current?.id === taskId) prevTask.current = deletedTaskConst;
    setTaskList(taskList.filter((task) => task.id !== taskId));
  }

  const handleAdd = () => {
    if (name.length == 0) return;
    const task = new TaskModel(name, description);
    setTaskList([...taskList, task]);
    setName("")
    setDescription("")
    nameInput.current?.focus();
  }

  const markAsComplete = (taskId?: string) => {
    if (!taskId) return;
    setTaskList(taskList.map(task => {
      if (task.id === taskId) {
        task.isComplete = !task.isComplete
      }
      return task;
    }))
  }

  const onKeyDownInNameInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") descriptionInput.current?.focus();
    if (e.key === "ArrowRight") descriptionInput.current?.focus();
  }

  const onKeyDownInDescriptionInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleAdd();
    if (e.key === "ArrowLeft") nameInput.current?.focus();
  }

  const loadMockTasks = () => {
    setTaskList(TaskModel.provideMockTasks())
  }

  return (
    <div className={classes.wrapper}>
      <div>
        <input
          onKeyDown={onKeyDownInNameInput}
          ref={nameInput}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          onKeyDown={onKeyDownInDescriptionInput}
          ref={descriptionInput}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button onClick={handleAdd}>Add task</button>
        <button onClick={loadMockTasks}>Load mock tasks</button>
      </div>

      <div className={classes.innerWrapper}>
        <div style={{maxWidth: '80%'}}>
          {taskList.map((task: TaskModel) => (
            <div key={task.id}>
              <Task
                task={task}
                deleteTask={handleDelete}
                select={() => handleSelection(task)}
                markAsComplete={() => markAsComplete(task.id)}
              />
            </div>
          ))}
        </div>

        <div className={"demo-container"}>
          <div>Current and prev</div>
          {currentTask && <Task task={currentTask} markAsComplete={() => markAsComplete(currentTask.id)} />}
          {prevTask.current && <Task task={prevTask.current} markAsComplete={() => markAsComplete(currentTask?.id)}/>}
        </div>
      </div>
    </div>
  )
}