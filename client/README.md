 <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-8">
          <h1 className="text-4xl font-bold text-center text-gray-700 mb-8">
            Todos Collection
          </h1>

          <form
            className="flex items-center gap-2 shadow-sm border border-gray-200 p-2 rounded-lg"
            onSubmit={addNewTodo}>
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

          <div className="mt-8">
            {todos.length === 0 ? (
              <div className="flex flex-col items-center justify-center space-y-4">
                <IoClipboardOutline className="text-5xl text-gray-300" />
                <h2 className="text-xl text-gray-600">No todos found</h2>
                <p className="text-gray-500">Add todo to get started</p>
              </div>
            ) : (
              <div className="space-y-4">
                {todos.map((todo) => {
                  return (
                    <div
                      className="flex items-center justify-between"
                      key={todo._id}>
                      {editingTodo === todo._id ? (
                        <div className="flex items-center gap-x-3 w-full">
                          <input
                            type="text"
                            className="flex-1 p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-300 shadow-inner"
                            value={editedText}
                            onChange={(e) => setEditedText(e.target.value)}
                          />
                          <div className="flex gap-x-2">
                            <button
                              className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg cursor-pointer"
                              onClick={() => savEditedTodo(todo._id)}>
                              <MdModeEditOutline />
                            </button>
                            <button
                              className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-gray rounded-lg cursor-pointer"
                              onClick={() => setEditingTodo(null)}>
                              <IoClose />
                            </button>
                          </div>
                        </div>
                      ) : (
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
                            <span className="text-gray-800 truncate font-medium">
                              {todo.text}
                            </span>
                          </div>
                          <div className="flex gap-x-2">
                            <button
                              className="p-2 text-blue-500 hover-text-blue-700 hover:bg-blue duration-200rounded-lg cursor-pointer"
                              onClick={() => startEditing(todo)}>
                              <MdModeEditOutline />
                            </button>
                            <button
                              className="p-2 text-red-500 hover-text-blue-700 hover:bg-red duration-200rounded-lg cursor-pointer"
                              onClick={() => deleteTodo(todo._id)}>
                              <FaTrash />
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

toast.success("Todo deleted successfully");
