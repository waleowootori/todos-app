import Todo from "../model/todo.js";

export const createTodo = async (req, res) => {
  const todo = new Todo({ text: req.body.text });
  try {
    const savedTodo = await todo.save();
    res.status(201).json(savedTodo);
  } catch (error) {
    res.status(500).json({ message: "Failed to create todo" });
  }
};

export const getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.find();
    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ message: "Error fetching data" });
  }
};

export const getTodo = async (req, res) => {
  try {
    const todo = await Todo.findOne({ _id: req.params.id });
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.status(200).json(todo);
  } catch (error) {
    res.status(500).json({ message: "Error fetching todo" });
  }
};

export const updateTodo = async (req, res) => {
  try {
    const updatedTodo = await Todo.findOne({ _id: req.params.id });
    if (!updatedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    updatedTodo.text = req.body.text || updatedTodo.text;
    updatedTodo.completed = req.body.completed ?? updatedTodo.completed;

    //     await updatedTodo.save();
    //     res.status(200).json(updatedTodo);
    //   } catch (error) {
    //     res.status(500).json({ message: "Error updating todo" });
    //   }
    // };

    // if (req.body.text !== undefined) {
    //   updatedTodo.text = req.body.text;
    // }

    // if (req.body.completed !== undefined) {
    //   updatedTodo.completed = req.body.completed;
    // }

    updatedTodo.save();
    res.status(200).json(updatedTodo);
  } catch (error) {
    res.status(500).json({ message: "Error updating todo" });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    await Todo.findOneAndDelete({ _id: req.params.id });
    res.status(200).json({ message: "Todo Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting todo" });
  }
};
