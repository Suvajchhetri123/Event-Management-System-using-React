import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./AddEvent.module.css";

export default function AddEvent({ events, setEvents }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState(""); // New time state
  const [location, setLocation] = useState("");
  const [tasks, setTasks] = useState([""]);
  const navigate = useNavigate();

  const handleTaskChange = (index, value) => {
    const newTasks = [...tasks];
    newTasks[index] = value;
    setTasks(newTasks);
  };

  const addTaskField = () => {
    setTasks([...tasks, ""]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !date || !time || !location) return alert("All fields required");

    const filteredTasks = tasks.filter((task) => task.trim() !== "");

    const newEvent = {
      id: Date.now(),
      title,
      date,
      time, // save time
      location,
      done: false,
      tasks: filteredTasks.map((task) => ({ name: task, done: false })),
    };

    setEvents([...events, newEvent]);

    // Clear fields
    setTitle("");
    setDate("");
    setTime("");
    setLocation("");
    setTasks([""]);

    navigate("/events");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2>Add Event</h2>
      <input
        className={styles.input}
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        className={styles.input}
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <input
        className={styles.input}
        type="time"          // New input for time
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />
      <input
        className={styles.input}
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <h3>Event To-Do List</h3>
      {tasks.map((task, index) => (
        <input
          key={index}
          className={styles.input}
          placeholder={`Task ${index + 1}`}
          value={task}
          onChange={(e) => handleTaskChange(index, e.target.value)}
        />
      ))}

      <button
        type="button"
        onClick={addTaskField}
        className={`${styles.button} ${styles.addTaskButton}`}
      >
        + Add Task
      </button>

      <button type="submit" className={styles.button}>
        Add Event
      </button>
    </form>
  );
}