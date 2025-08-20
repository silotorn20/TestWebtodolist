import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { ToDoListService } from './todolist.service';
import { CommonModule } from '@angular/common';   // สำหรับ ngFor, ngClass
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  // imports: [RouterOutlet],
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend-angular');
  todolist: any[] = [];
    text: string = "";

    constructor(private ToDoListService:ToDoListService) {}

    async ngOnInit() {
      this.todolist = await this.ToDoListService.getToDoList();
    }

     async addTodo() {
      if (!this.text.trim()) return;
      const newTodo = await this.ToDoListService.addTodo(this.text);
      this.todolist.push(newTodo);
      this.text = "";
    }

    async toggle(todo: any) {
      const updated = await this.ToDoListService.updateTodo(todo.id, todo.text, todo.completed ? 0 : 1);
      this.todolist = this.todolist.map(t => t.id === todo.id ? updated : t);
    }
}
