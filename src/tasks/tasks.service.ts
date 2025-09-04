import { Injectable } from '@nestjs/common';
import { Task } from './task.entity';

@Injectable()
export class TasksService {
    private tasks: Task[] = [];
    private idCounter= 1;
    
    findAll(): Task[] {
        return this.tasks;
    }

    create(title:string, description: string): Task {
        const newTask : Task = {
            id: this.idCounter++,
            title,
            description,
            completed: false,
        };
        this.tasks.push(newTask);
        return newTask;
    }

    completeTask(id:number): Task {
        const task = this.tasks.find(t=> t.id === id);
        if(!task) throw new Error(`Task with ID ${id} not found`);
        task.completed = true;
        return task;
    }
}
