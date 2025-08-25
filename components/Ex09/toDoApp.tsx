import React, { Component } from "react";

type Todo = {
  text: string;
  done: boolean;
};

type State = {
  todos: Todo[];
};

export default class toDoApp extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      todos: [],
    };
  }

  addTask = () => {
    const text = prompt("Nhap cong viec:") || "";
    const newText = text.trim();
    if (!newText) return;
    
    const isDuplicate = this.state.todos.some(
      (todo) => todo.text.toLowerCase() === newText.toLowerCase()
    );
    if (isDuplicate) {
      alert("Cong viec nay da ton tai!");
      return;
    }

    this.setState((prevState) => ({
      todos: [...prevState.todos, { text: newText, done: false }],
    }));
  };

  toggleTask = (index: number) => {
    const newTodos = [...this.state.todos];
    newTodos[index].done = !newTodos[index].done;
    this.setState({ todos: newTodos });
  };

  removeTask = (index: number) => {
    const newTodos = [...this.state.todos];
    newTodos.splice(index, 1);
    this.setState({ todos: newTodos });
  };

  render() {
    return (
      <div>
        <h2>Todo List</h2>
        <button onClick={this.addTask}>Them cong viec</button>
        <ul>
          {this.state.todos.map((todo, index) => (
            <li key={index}>
              <div>
                {todo.done ? todo.text : <s>{todo.text}</s>}
              </div>
              <button onClick={() => this.toggleTask(index)}>
                {todo.done ? "Hoan tac" : "Hoan thanh"}
              </button>
              <button onClick={() => this.removeTask(index)}>Xoa</button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}