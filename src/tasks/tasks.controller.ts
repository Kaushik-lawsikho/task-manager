import { Body, Controller, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { AuthGuard } from 'src/common/guards/auth.guard';

@Controller('tasks')
export class TasksController {
    constructor(private readonly tasksService: TasksService) {}
    
    @UseGuards(AuthGuard)
    @Get()
    findAll() {
        return this.tasksService.findAll();
    }

    @Post()
    create(@Body() dto: CreateTaskDto) {
        return this.tasksService.create(dto.title, dto.description);
    }

    @Post(':id/complete')
    complete(@Param('id', ParseIntPipe) id:number) {
        return this.tasksService.completeTask(id);
    }

}
