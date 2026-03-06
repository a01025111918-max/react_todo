import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import styles from "./TodoRegist.module.css";

const TodoRegist = ({ registTodo }) => {
  const [todo, setTodo] = useState({ todoContent: "", todoWriter: "" });
  const navigate = useNavigate();
  const backServer = import.meta.env.VITE_BACKSERVER; // 빠진 부분

  // input 입력 시 state 변경
  const inputTodo = (e) => {
    const { name, value } = e.target;
    setTodo({ ...todo, [name]: value });
  };

  // 등록 버튼 클릭
  const submit = (e) => {
    e.preventDefault();

    if (todo.todoContent === "" || todo.todoWriter === "") {
      alert("작성자와 내용 모두 입력해주세요.");
      return;
    }

    registTodo(todo);
    console.log(todo); // 확인용
  };

  return (
    <form className={styles.form} onSubmit={submit}>
      <div className={styles.input_wrap}>
        <label htmlFor="todoWriter">작성자</label>
        <input
          type="text"
          name="todoWriter"
          id="todoWriter"
          value={todo.todoWriter}
          onChange={inputTodo}
        />
      </div>

      <div className={styles.input_wrap}>
        <label htmlFor="todoContent">내용</label>
        <input
          type="text"
          name="todoContent"
          id="todoContent"
          value={todo.todoContent}
          onChange={inputTodo}
        />
      </div>

      <div className={styles.button_wrap}>
        <button className={styles.btn} type="submit">
          등록하기
        </button>
      </div>
    </form>
  );
};

export default TodoRegist;
