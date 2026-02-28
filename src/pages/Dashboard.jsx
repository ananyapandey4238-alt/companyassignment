import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
import TodoSection from "../components/TodoSection";
import EditTodo from "../components/EditTodo";

export default function Dashboard() {
  return (
    <div className="h-screen flex text-white">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <TopBar />

        <div className="flex flex-1 gap-4 p-4">
          <TodoSection />
          <EditTodo />
        </div>
      </div>
    </div>
  );
}