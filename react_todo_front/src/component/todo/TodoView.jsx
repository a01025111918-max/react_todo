import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const TodoView = () => {
  const { todoNo } = useParams(); // URL 파라미터에서 todoNo
  const navigate = useNavigate();

  const [todo, setTodo] = useState(null);
  const backServer = import.meta.env.VITE_BACKSERVER;

  // 상세조회
  useEffect(() => {
    axios
      .get(`${backServer}/todos/${todoNo}`)
      .then((res) => {
        if (res.data) {
          setTodo(res.data);
        }
      })
      .catch((err) => console.log(err));
  }, [todoNo]);

  // 삭제
  const deleteTodo = () => {
    axios
      .delete(`${backServer}/todos/${todoNo}`)
      .then((res) => {
        alert("삭제 완료");
        navigate("/todos"); // 리스트 페이지로 이동
      })
      .catch((err) => console.log(err));
  };

  return (
    <div>
      <h3 className="page-title">Todo 상세보기</h3>

      <div className="board-view-wrap">
        <p className="board-view-title">{todo.todoContent}</p>

        <ul className="board-view-info">
          <li>번호</li>
          <li>{todo.todoNo}</li>

          <li>내용</li>
          <li>{todo.todoContent}</li>

          <li>작성자</li>
          <li>{todo.todoWriter}</li>

          <li>상태</li>
          <li>{todo.todoDone === 0 ? "진행중" : "완료"}</li>

          <li>등록일</li>
          <li className="date-li">{todo.todoDate}</li>
        </ul>

        <div className="board-view-button">
          <button onClick={() => navigate(`/todo/update/${todo.todoNo}`)}>
            수정
          </button>
          <button onClick={deleteTodo}>삭제</button>
        </div>
      </div>
    </div>
  );
};

export default TodoView;
