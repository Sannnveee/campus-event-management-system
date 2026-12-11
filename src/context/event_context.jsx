import { createContext, useContext, useEffect, useMemo, useState } from "react";

const event_context = createContext(null);

const starter_events = [
  {
    id: "e1",
    title: "Tech Innovators Summit",
    category: "Technology",
    date: "2027-01-18",
    time: "10:00 AM",
    venue: "Main Auditorium",
    description:
      "Explore emerging technologies, meet student innovators and learn from industry speakers.",
    capacity: 150,
    organizer: "Computer Science Department",
  },
  {
    id: "e2",
    title: "Cultural Fest 2027",
    category: "Cultural",
    date: "2027-01-25",
    time: "4:00 PM",
    venue: "University Ground",
    description:
      "A celebration of music, dance, art and campus creativity. Everyone is welcome.",
    capacity: 500,
    organizer: "Cultural Committee",
  },
  {
    id: "e3",
    title: "CodeSprint Hackathon",
    category: "Technology",
    date: "2027-02-02",
    time: "9:00 AM",
    venue: "Innovation Lab",
    description:
      "Build a creative solution with your team in this student coding challenge.",
    capacity: 80,
    organizer: "Coding Club",
  },
  {
    id: "e4",
    title: "Career Connect Workshop",
    category: "Workshop",
    date: "2027-02-10",
    time: "11:00 AM",
    venue: "Seminar Hall 2",
    description:
      "Improve your resume, interview skills and professional networking confidence.",
    capacity: 100,
    organizer: "Placement Cell",
  },
];

function read_storage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function event_provider({ children }) {
  const [events, set_events] = useState(() =>
    read_storage("campus_events", starter_events),
  );

  const [registrations, set_registrations] = useState(() =>
    read_storage("campus_registrations", []),
  );

  const [student, set_student] = useState(() =>
    read_storage("campus_student", {
      name: "Student",
      email: "student@example.com",
    }),
  );

  useEffect(() => {
    localStorage.setItem("campus_events", JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem("campus_registrations", JSON.stringify(registrations));
  }, [registrations]);

  useEffect(() => {
    localStorage.setItem("campus_student", JSON.stringify(student));
  }, [student]);

  function add_event(event) {
    set_events((current) => [
      ...current,
      {
        ...event,
        id: crypto.randomUUID(),
      },
    ]);
  }

  function update_event(id, updated) {
    set_events((current) =>
      current.map((event) =>
        event.id === id ? { ...event, ...updated } : event,
      ),
    );
  }

  function delete_event(id) {
    set_events((current) => current.filter((event) => event.id !== id));

    set_registrations((current) =>
      current.filter((item) => item.event_id !== id),
    );
  }

  function register_event(event_id, details) {
    const event = events.find((item) => item.id === event_id);

    if (!event) return false;

    const already_registered = registrations.some(
      (item) =>
        item.event_id === event_id &&
        item.email.toLowerCase() === details.email.toLowerCase(),
    );

    if (already_registered) return false;

    const total_registered = registrations.filter(
      (item) => item.event_id === event_id,
    ).length;

    if (total_registered >= Number(event.capacity)) return false;

    set_registrations((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        event_id,
        ...details,
        registered_at: new Date().toISOString(),
      },
    ]);

    return true;
  }

  function cancel_registration(id) {
    set_registrations((current) => current.filter((item) => item.id !== id));
  }

  const value = useMemo(
    () => ({
      events,
      registrations,
      student,
      set_student,
      add_event,
      update_event,
      delete_event,
      register_event,
      cancel_registration,
    }),
    [events, registrations, student],
  );

  return (
    <event_context.Provider value={value}>{children}</event_context.Provider>
  );
}

export function use_events() {
  const context = useContext(event_context);

  if (!context) {
    throw new Error("use_events must be used inside event_provider");
  }

  return context;
}
