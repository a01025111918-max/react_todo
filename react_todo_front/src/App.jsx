import { useState, useEffect } from "react";
import Header from "./component/commens/Header";
import TodoListPage from "./pages/TodoListPage";
import TodoRegistPage from "./pages/TodoRegistPage";
import { Routes, Route } from "react-router-dom";
import TodoView from "./component/todo/TodoView";

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<TodoListPage />} />
        <Route path="/regist" element={<TodoRegistPage />} />
        <Route path="/TodoView/:todoNo" element={<TodoView />}></Route>
      </Routes>
    </div>
  );
}

export default App;
