const getBadge = (score: number) => {
  if (score > 70) return "high";
  if (score > 40) return "medium";
  return "low";
};

const NotificationCard = ({ n }: any) => {
  return (
    <div className={`card ${getBadge(n.priority)}`}>
      <div className="card-header">
        <h4>{n.title}</h4>
        <span className="badge">{getBadge(n.priority).toUpperCase()}</span>
      </div>

      <p className="type">{n.type}</p>
      {n.dueDate && <p className="due">Due: {n.dueDate}</p>}
    </div>
  );
};

export default NotificationCard;