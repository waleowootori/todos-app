import { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import AddTodo from "./AddTodo"
import EmptyTodo from "./EmptyTodo";
import Todo from "./Todo";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  const addNewTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) {
      toast.error("Please add todo");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/todos", {
        text: newTodo.trim(),
      });
      setTodos([...todos, res.data]);
      setNewTodo("");
      toast.success("Todo added successfully");
    } catch (error) {
      console.log(`Error adding todos: ${error.message}`);
    }
  };

  const fetchTodos = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/todos");
      setTodos(res.data);
    } catch (error) {
      console.log(`Error deleting todo: ${error.message}`);
      toast.error("Failed to delete todo");
    }
  };

  const deleteTodo = async (todoId) => {
    try {
      await axios.delete(`/api/todos/${todoId}`);
      setTodos(
        todos.filter((todo) => {
          return todo._id !== todoId;
        })
      );
    } catch (error) {
      console.log(`Error fetching todos: ${error.message}`);
    }
  };

  const startEditing = (todo) => {
    setEditingTodo(todo._id);
    setEditedText(todo.text);
  };

  const toggleTodo = async (todoId) => {
    try {
      const todo = todos.find((t) => {
        return t._id === todoId; // find the todo to be toggled
      });

      const res = await axios.patch(
        `http://localhost:5000/api/todos/${todoId}`,
        {
          completed: !todo.completed,
        }
      );

      setTodos(
        todos.map((t) => {
          return t._id === todoId ? res.data : t;
        })
      );
    } catch (error) {}
  };

  useEffect(() => {
    fetchTodos();
  }, []);
  return (
    <>
      <ToastContainer position="top-center" />
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-8">
          <h1 className="text-4xl font-bold text-center text-gray-700 mb-8">
            Todos Collection
          </h1>

          <AddTodo
            addNewTodo={addNewTodo}
            newTodo={newTodo}
            setNewTodo={setNewTodo}
          />

          <div className="mt-8">
            {todos.length === 0 ? (
              <EmptyTodo />
            ) : (
              <div className="space-y-4">
                {todos.map((todo) => {
                  return (
                    <Todo
                      key={todo._id}
                      todo={todo}
                      toggleTodo={toggleTodo}
                      deleteTodo={deleteTodo}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
