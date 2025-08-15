import style from "./TaskForm.module.scss";

export const TaskForm = ({ handleSubmit }) => {
  return (
    <form className={style.form} onSubmit={handleSubmit}>
      <input type="text" className={style.form__name} placeholder="New Task" required maxLength={19} />
      <button className={style.form__submit} type="submit">Create</button>
    </form>
  )
}

