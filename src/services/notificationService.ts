import data from "../data/notifications.json";

let notifications = [...data];

export const simulateIncoming = () => {
  const newItem = {
    id: Date.now(),
    title: "New Notification " + Math.floor(Math.random() * 100),
    type: ["fee", "exam", "result", "placement"][Math.floor(Math.random() * 4)],
    dueDate: "2026-05-06",
    isRead: false
  };

  notifications = [newItem, ...notifications];
};

export const getNotifications = () => {
  return new Promise<any[]>((resolve) => {
    setTimeout(() => resolve([...notifications]), 500);
  });
};