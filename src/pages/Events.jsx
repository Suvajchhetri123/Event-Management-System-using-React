import React from "react";

export default function Events({ events, setEvents }) {
  // Toggle event completion
  const toggleEventDone = (eventIndex) => {
    const newEvents = [...events];
    newEvents[eventIndex].done = !newEvents[eventIndex].done;
    setEvents(newEvents);
  };

  // Toggle task completion
  const toggleTaskDone = (eventIndex, taskIndex) => {
    const newEvents = [...events];
    newEvents[eventIndex].tasks[taskIndex].done =
      !newEvents[eventIndex].tasks[taskIndex].done;
    setEvents(newEvents);
  };

  return (
    <div style={{ maxWidth: "800px", margin: "auto", padding: "20px" }}>
      <h2>All Events</h2>
      {events.length === 0 ? (
        <p>No events added yet.</p>
      ) : (
        events.map((event, eIndex) => (
          <div
            key={event.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "20px",
              borderRadius: "8px",
            }}
          >
            <h3>{event.title}</h3>
            <p>
              <b>Date:</b> {event.date} | <b>Time:</b> {event.time} |{" "}
              <b>Location:</b> {event.location}
            </p>
            <label>
              <input
                type="checkbox"
                checked={event.done}
                onChange={() => toggleEventDone(eIndex)}
              />{" "}
              Completed
            </label>

            {event.tasks.length > 0 && (
              <>
                <h4>To-Do List</h4>
                <ul>
                  {event.tasks.map((task, tIndex) => (
                    <li key={tIndex}>
                      <label>
                        <input
                          type="checkbox"
                          checked={task.done}
                          onChange={() => toggleTaskDone(eIndex, tIndex)}
                        />{" "}
                        {task.name}
                      </label>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
}