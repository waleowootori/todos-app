import { useNavigate, useParams } from "react-router-dom";
import React from "react";
import { MdModeEditOutline } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import axios from "axios";
import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";

const EditTodo = () => {
  const [editTodo, setEditTodo] = useState("");
  const [todo, setTodo] = useState("");
  const { todoId } = useParams();

  const navigate = useNavigate();

  useEffect(() => {
    const fetchTodo = async () => {
      try {
        const { data: todo } = await axios.get(`/api/todos/${todoId}`);
        setTodo(todo);
      } catch (error) {
        console.error(error);
      }
    };

    fetchTodo();
  }, [todoId]);

  const handleEditTodo = async (e) => {
    e.preventDefault();
    try {
      if (!editTodo.trim()) {
        toast.error("Please Edit Task");
        return;
      }

      const updatedTodo = await axios.patch(`/api/todos/${todoId}`, {
        text: editTodo,
      });
      navigate("/");
    } catch (error) {
      console.error(error);
    }
  };

  const handleClose = () => {
    navigate("/");
  };

  return (
    <>
      <ToastContainer position="top-center" />
      <div className="bg-white rounded-2xl shadow-xl mx-auto mt-24 w-auto max-w-lg p-8">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb--8">
          Edit Todo
        </h1>
        <form
          className="flex items-center gap-2 shadow-sm border border-gray-200 p-2 rounded-lg"
          onSubmit={handleEditTodo}>
          <input
            type="text"
            className="flex-1 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-300 shadow-inner"
            value={editTodo}
            onChange={(e) => setEditTodo(e.target.value)}
            placeholder={todo.text}
          />
          <div className="flex gap-x-2">
            <button className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg cursor-pointer">
              <MdModeEditOutline />
            </button>
            <button
              className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-gray rounded-lg cursor-pointer"
              onClick={handleClose}>
              <IoClose />
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default EditTodo;
