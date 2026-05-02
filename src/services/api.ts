import { getNotifications, simulateIncoming } from "./notificationService";

export const fetchNotifications = async () => {
  const start = performance.now();
  const res = await getNotifications();
  const end = performance.now();
  console.log(`📡 Request completed in ${Math.round(end - start)} ms`);
  return res;
};

export const refreshNotifications = () => {
  simulateIncoming();
};
