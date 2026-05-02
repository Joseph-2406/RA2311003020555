import PriorityBox from "./components/PriorityBox";
import "./styles.css";

function App() {
  return (
    <div className="container">
      <h1>🔔 Notification Dashboard</h1>

      <PriorityBox limit={5} />
      <PriorityBox limit={10} />
    </div>
  );
}

export default App;