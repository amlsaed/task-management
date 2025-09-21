import { Body, Controller, Delete, Get, Patch, Post } from '@nestjs/common';
import { Task, TaskStatus } from '../models/task.model';
import { v4 as uuid } from 'uuid';
import { TasksService } from '../services/tasks.service';
import { CreateTaskDto } from '../dto/createTask.dto';

@Controller('tasks')
export class TasksController {
  constructor(private taskService: TasksService) {}

  @Get()
  getAllTasks(): Task[] {
    return this.taskService.getAllTasks();
  }

  @Get(':id')
  getTTaskById(id: string): Task {
    return this.taskService.getTaskById(id);
  }

  @Post('')
  createTask(@Body() createTaskDto: CreateTaskDto): Task {
    return this.taskService.createTask(createTaskDto);
  }

  @Delete(':id')
  deleteTaskById(id: string): void {
    this.taskService.deleteTaskById(id);
  }

  @Patch(':id')
  updateTaskById(id: string, updateData: TaskStatus): Task {
    return this.taskService.updateTaskById(id, updateData);
  }
}
