import style from "./TaskList.module.scss";

export const TaskList = ({ tasks, onRemove }) => {
  return (
    <ul className={style.taskslist}>
      {tasks.map(el => (
        <li className={style.taskslist__item} id={el.id} key={el.id}>
          <p className={style.taskslist__name}>{el.text}</p>
          <button className={style.taskslist__remove} onClick={onRemove}>Remove</button>
        </li>
      ))}
    </ul>
  )
}

