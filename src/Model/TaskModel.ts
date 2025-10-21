import { v4 as uuid } from 'uuid';

export class TaskModel {
  public readonly id: string;
  name: string;
  description: string;
  isComplete: boolean;

  constructor(name: string, description: string) {
    this.id = uuid();
    this.name = name;
    this.description = description;
    this.isComplete = false;
  }

  static provideMockTasks(): TaskModel[] {
    return [
      new TaskModel("first", "description"),
      new TaskModel("second", "description"),
      new TaskModel("third", "description"),
      new TaskModel("fourth", "description"),
      new TaskModel("fifth", "description"),
    ]
  }

  static provideDeletedTaskPlaceholder() {
    return new TaskModel("deleted", "")
  }
}