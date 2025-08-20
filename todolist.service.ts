import { Injectable } from "@angular/core";
import axios from "axios";

@Injectable({
  providedIn: "root"
})

export class ToDoListService {
  API = 'http://localhost:3000/todolist';

  async getToDoList() {
    const res = await axios.get(this.API);
    return res.data;
  }

    async addTodo(text: string) {
    const res = await axios.post(this.API, { text });
    return res.data;
  }

  async updateTodo(id: number, text: string, completed: number) {
    const res = await axios.put(`${this.API}/${id}`, { text, completed });
    return res.data;
  }
}


