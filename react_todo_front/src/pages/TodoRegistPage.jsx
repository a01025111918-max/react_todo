import axios from "axios";
import styles from "./pagelayout.module.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import TodoRegist from "../component/todo/TodoRegist";

const TodoRegistPage = () => {
  const [todo, setTodo] = useState({
    todoContent: "",
    todoWriter: "",
  });

  const navigate = useNavigate();

  const registTodo = (todo) => {
    axios.post(`${import.meta.env.VITE_BACKSERVER}/todos`, todo).then((res) => {
      console.log(res);
      if (res.data === 1) {
        navigate("/");
      }
    });
  };

  return (
    <div className={styles.page}>
      <h3 className={styles.page_title}>todo등록</h3>
      <TodoRegist registTodo={registTodo} />
    </div>
  );
};

export default TodoRegistPage;
