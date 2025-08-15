import React from "react";
import { TaskList } from "./TaskList/TaskList.jsx";
import { TaskForm } from "./TaskForm/TaskForm.jsx";
import style from "./Tasks.module.scss";

export class Tasks extends React.Component {
  state = {
    tasks: [
      {
        id: 0,
        text: "Cook breakfast",
      },
      {
        id: 1,
        text: "Go for a walk",
      },
      {
        id: 2,
        text: "Do homework",
      },
    ],
  }

  onRemove = (ev) => {
    this.setState({
      tasks: this.state.tasks.filter(el => el.id !== Number(ev.target.parentElement.id)),
    });
  }

  onSubmit = (ev) => {
    ev.preventDefault();

    this.state.tasks.push({
      id: this.state.tasks[this.state.tasks.length - 1].id + 1,
      text: ev.target.children[0].value,
    });

    this.setState({
      tasks: this.state.tasks,
    });
  }

  render() {
    return (
      <>
        <div className={style.tasks}>
          <h1 className={style.tasks__title}>Task List</h1>
          <TaskForm handleSubmit={this.onSubmit} />
          <TaskList tasks={this.state.tasks} onRemove={this.onRemove} />
        </div>
      </>
    );
  }
}
