import React from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useState } from "react";

const AddTodo = ({ addNewTodo, newTodo, setNewTodo }) => {
  return (
    <form
      className="flex items-center gap-2 shadow-sm border border-gray-200 p-2 rounded-lg"
      onSubmit={(e) => {
        addNewTodo(e);
      }}>
      <input
        type="text"
        className="outline-none flex-1 px-3 py-2 text-gray-700 placeholder:text-gray-400"
        placeholder="enter todo"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
      />
      <button className="bg-blue-500 hover:bg-blue-600 px-4 py-2 text-white rounded-md font-medium cursor-pointer">
        Add Todo
      </button>
    </form>
  );
};

export default AddTodo;
