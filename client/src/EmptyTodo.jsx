import { IoClipboardOutline } from "react-icons/io5";

const EmptyTodo = () => {
  return (
    <div className="flex-col items-center justify-center space-y-4">
      <IoClipboardOutline className="text-5xl text-gray-300" />
      <h2 className="text-xl text-gray-600">No todos found</h2>
      <p className="text-gray-500">Add todo to get started</p>
    </div>
  );
};

export default EmptyTodo;
