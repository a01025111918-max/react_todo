import { useState, useEffect } from "react";
import axios from "axios";
import styles from "./pagelayout.module.css";
import TodoList from "../component/todo/TodoList";

const TodoListPage = () => {
  const [todoList, setTodoList] = useState([]);
  const backServer = import.meta.env.VITE_BACKSERVER;

  console.log(backServer);

  useEffect(() => {
    axios
      .get(`${backServer}/todos`)
      .then((res) => {
        if (res !== "") {
          setTodoList(res.data);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className={styles.page}>
      <h3 className={styles.page_title}>todo 목록</h3>
      <TodoList todoList={todoList} />
    </div>
  );
};

export default TodoListPage;
