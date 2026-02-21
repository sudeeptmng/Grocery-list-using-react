import { useState, useEffect, useRef } from "react";
import Items from "./components/Items";
import Form from "./components/Form";
import { ToastContainer, toast } from "react-toastify";
import { nanoid } from "nanoid";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

const getLocalStorage = () => {
  const list = localStorage.getItem("grocery-list");
  return list ? JSON.parse(list) : [];
};

const setLocalStorage = (items) => {
  localStorage.setItem("grocery-list", JSON.stringify(items));
};

const App = () => {
  const [items, setItems] = useState(getLocalStorage());
  const [editId, setEditId] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (editId && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editId]);

  const addItem = (itemName) => {
    const newItems = [
      ...items,
      { id: nanoid(), name: itemName, completed: false },
    ];
    setItems(newItems);
    setLocalStorage(newItems);
    toast.success("item added to the list");
  };

  const editCompleted = (itemId) => {
    const newItems = items.map((item) =>
      item.id === itemId
        ? { ...item, completed: !item.completed }
        : item
    );
    setItems(newItems);
    setLocalStorage(newItems);
  };

  const removeItem = (itemId) => {
    const newItems = items.filter((item) => item.id !== itemId);
    setItems(newItems);
    setLocalStorage(newItems);
    toast.success("item deleted");
  };

  const updateItemName = (newName) => {
    const newItems = items.map((item) =>
      item.id === editId ? { ...item, name: newName } : item
    );
    setItems(newItems);
    setLocalStorage(newItems);
    setEditId(null);
    toast.success("item updated");
  };

  return (
    <section className="section-center">
      <ToastContainer position="top-center" />
      <Form
        addItem={addItem}
        updateItemName={updateItemName}
        editItemId={editId}
        itemToEdit={items.find((item) => item.id === editId)}
        inputRef={inputRef}
      />
      <Items
        items={items}
        editCompleted={editCompleted}
        removeItem={removeItem}
        setEditId={setEditId}
      />
    </section>
  );
};

export default App;