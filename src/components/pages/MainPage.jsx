import React from "react";
import "./MainPage.scss";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import {
  veiwTasks,
  markDone,
  cancelTask,
  deleteFromDone,
} from "../../toolkit/Main";

const MainPage = () => {
  const dispatch = useDispatch();
  const { task, doneTasks } = useSelector((state) => state.mainReducer);
  const allTasks = async () => {
    const res = await axios.get(
      "https://68916c9b447ff4f11fbc8524.mockapi.io/todo/Commenta"
    );
    dispatch(veiwTasks(res.data));
  };
  const deleteTaskFromAPI = async (id) => {
    await axios.delete(
      `https://68916c9b447ff4f11fbc8524.mockapi.io/todo/Commenta/${id}`
    );
    dispatch(deleteFromDone(id));
  };
  return (
    <div id="mainpage">
      <div className="container">
        <div className="mainpage">
          <div className="mainpage--option">
            <select>
              <option value="">doesn't matter</option>
            </select>
            <button onClick={allTasks}>GET</button>
            <p>Your points:{doneTasks.length}</p>
          </div>
          <div className="mainpage--tasks">
            <h2>Активные задачи</h2>
            <div className="scroll-box">
              {task.map((el) => (
                <div key={el.id} className="task">
                  <h3>{el.name}</h3>
                  <p>{el.comment}</p>
                  <button onClick={() => dispatch(markDone(el.id))}>
                    Done
                  </button>
                  <button onClick={() => dispatch(cancelTask(el.id))}>
                    Cancel
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className="mainpage--done">
            <h2>Завершённые задачи</h2>
            <div className="scroll-box">
              {doneTasks.map((el) => (
                <div key={el.id} className="task done">
                  <h3>{el.name}</h3>
                  <p>{el.comment}</p>
                  <button onClick={() => deleteTaskFromAPI(el.id)}>
                    Удалить
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainPage;
