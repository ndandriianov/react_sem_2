import {TaskModel} from "../Model/TaskModel.ts";
import {Task} from "./Task.tsx";
import {Component, createRef} from "react";
import classes from './components.module.css'
import '../index.css'
import * as React from "react";

interface TaskListClassState {
  taskList: TaskModel[];
  name: string;
  description: string;
  currentTask?: TaskModel;
}

export class TaskListClass extends Component<object, TaskListClassState> {

  prevTask = createRef<TaskModel | undefined>();
  nameInput = createRef<HTMLInputElement>();
  descriptionInput = createRef<HTMLInputElement>();
  deletedTaskConst = TaskModel.provideDeletedTaskPlaceholder()

  constructor(props: object) {
    super(props);
    this.state = {
      taskList: [],
      name: "",
      description: "",
      currentTask: undefined,
    }
  }

  handleSelection = (task: TaskModel) => {
    if (task.id === this.state.currentTask?.id) return;
    this.prevTask.current = this.state.currentTask;
    this.setState({currentTask: task})
  }

  handleDelete = (taskId: string) => {
    if (this.state.currentTask?.id === taskId) this.setState({currentTask: this.deletedTaskConst});
    if (this.prevTask.current?.id === taskId) this.prevTask.current = this.deletedTaskConst;
    this.setState((prev) => ({
      taskList: prev.taskList.filter((task) => task.id !== taskId)
    }));
  }

  handleAdd = () => {
    const {name, description, taskList} = this.state;
    if (name.length == 0) return;
    const task = new TaskModel(name, description);
    this.setState({
      taskList: [...taskList, task],
      name: "",
      description: ""
    })
    this.nameInput.current?.focus();
  }

  loadMockTasks = () => {
    this.setState({
      taskList: TaskModel.provideMockTasks()
    })
  }

  markAsComplete = (taskId?: string) => {
    if (!taskId) return;
    this.setState({taskList: this.state.taskList.map(task => {
        if (task.id === taskId) {
          task.isComplete = !task.isComplete
        }
        return task;
      })})
  }

  onKeyDownInNameInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") this.descriptionInput.current?.focus();
    if (e.key === "ArrowRight") this.descriptionInput.current?.focus();
  }

  onKeyDownInDescriptionInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") this.handleAdd();
    if (e.key === "ArrowLeft") this.nameInput.current?.focus();
  }

  render() {
    return (
      <div className={classes.wrapper}>
        <div>
          <input
            onKeyDown={this.onKeyDownInNameInput}
            ref={this.nameInput}
            value={this.state.name}
            onChange={(e) => this.setState({name: e.target.value})}
          />
          <input
            onKeyDown={this.onKeyDownInDescriptionInput}
            ref={this.descriptionInput}
            value={this.state.description}
            onChange={(e) => this.setState({description: e.target.value})}
          />
          <button onClick={this.handleAdd}>Add task</button>
          <button onClick={this.loadMockTasks}>Load mock tasks</button>
        </div>

        <div className={classes.innerWrapper}>
          <div style={{maxWidth: '80%'}}>
            {this.state.taskList.map((task: TaskModel) => (
              <div key={task.id}>
                <Task
                  task={task}
                  deleteTask={this.handleDelete}
                  select={() => this.handleSelection(task)}
                  markAsComplete={() => this.markAsComplete(task.id)}
                />
              </div>
            ))}
          </div>

          <div className={"demo-container"}>
            <div>Current and prev</div>
            {this.state.currentTask &&
              <Task
                task={this.state.currentTask}
                markAsComplete={() => this.markAsComplete(this.state.currentTask?.id)}
              />
            }
            {this.prevTask.current &&
              <Task
                task={this.prevTask.current}
                markAsComplete={() => this.markAsComplete(this.prevTask?.current?.id)}
              />
            }
          </div>
        </div>
      </div>
    )
  }
}