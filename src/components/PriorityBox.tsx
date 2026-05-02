import { useEffect, useState } from "react";
import { fetchNotifications, refreshNotifications } from "../services/api";
import { calculatePriority } from "../utils/priorityCalculator";
import NotificationCard from "./NotificationCard";

const PriorityBox = ({ limit }: any) => {
  const [data, setData] = useState<any[]>([]);

  const load = async () => {
    const res = await fetchNotifications();

    const processed = res
      .filter(n => !n.isRead)
      .map(n => ({ ...n, priority: calculatePriority(n) }))
      .sort((a, b) => b.priority - a.priority)
      .slice(0, limit);

    setData(processed);
  };

  useEffect(() => {
    load();

    const interval = setInterval(() => {
      refreshNotifications();
      load();
    }, 5000);

    return () => clearInterval(interval);
  }, [limit]);

  return (
    <div className="box">
      <h2>Top {limit} Notifications</h2>
      {data.map(n => <NotificationCard key={n.id} n={n} />)}
    </div>
  );
};

export default PriorityBox;