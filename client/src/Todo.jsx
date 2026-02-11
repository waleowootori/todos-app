import { MdOutlineDone, MdModeEditOutline } from "react-icons/md";
import { FaTrash } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Todo = ({ todo, toggleTodo, startEditing, deleteTodo }) => {
  <div
    className="flex items-center justify-between"
    key={todo._id}>
    <>
      <div className="flex items-center gap-x-4 overflow-hidden">
        <button
          className={`flex-shrink-0 h-6 w-6 rounded-full border flex items-center justify-center cursor-pointer ${
            todo.completed
              ? "bg-green-500 border-green-500"
              : "border-gray-300 hover:border-blue-400"
          }`}
          onClick={() => toggleTodo(todo._id)}>
          {todo.completed && <MdOutlineDone />}
        </button>
        <span className="text-gray-800 truncate font-medium">{todo.text}</span>
      </div>
      <div className="flex gap-x-2">
        <Link to={`/${todo._id}`}>
          <button className="p-2 text-blue-500 hover-text-blue-700 hover:bg-blue duration-200rounded-lg cursor-pointer">
            <MdModeEditOutline />
          </button>
        </Link>
        <button
          className="p-2 text-red-500 hover-text-blue-700 hover:bg-red duration-200rounded-lg cursor-pointer"
          onClick={() => deleteTodo(todo._id)}>
          <FaTrash />
        </button>
      </div>
    </>
  </div>;
};

export default Todo;
