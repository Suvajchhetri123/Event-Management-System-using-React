import { useState } from "react";

export default function Dashboard({ events, setEvents }) {
  const [dark, setDark] = useState(false);

  // Toggle completion
  const toggleComplete = (index) => {
    const newEvents = [...events];
    newEvents[index].done = !newEvents[index].done; // toggle "done"
    setEvents(newEvents);
  };

  // Stats
  const total = events.length;
  const completed = events.filter((e) => e.done).length; // count completed

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>Dashboard</h1>

      <div style={{ marginTop: "20px" }}>
        <p>Total Events: {total}</p>
        <p>Completed Events: {completed}</p>
      </div>

      <table
        style={{
          width: "100%",
          marginTop: "20px",
          borderCollapse: "collapse",
          backgroundColor: dark ? "#222" : "#fff",
          color: dark ? "#fff" : "#000",
        }}
      >
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>S.N.</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Event Name</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Completed</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event, index) => (
            <tr key={index}>
              <td style={{ border: "1px solid #ccc", padding: "8px", textAlign:"center" }}>{index + 1}</td>
              <td style={{ border: "1px solid #ccc", padding: "8px", textAlign:"center" }}>{event.title}</td>
              <td style={{ border: "1px solid #ccc", padding: "8px", textAlign: "center" }}>
                <input
                  type="checkbox"
                  checked={event.done || false}
                  onChange={() => toggleComplete(index)}
                />
              </td>
            </tr>
          ))}
          {events.length === 0 && (
            <tr>
              <td colSpan="3" style={{ textAlign: "center", padding: "10px" }}>
                No events added yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}