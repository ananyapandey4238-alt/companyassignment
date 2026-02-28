import TodoCard from "./TodoCard";

export default function TodoSection() {
  return (
    <div className="flex-1">
        <div>
               <h2 className="text-lg font-semibold mb-4 border-b-3">Section</h2>
      

        </div>
   
      <div className="grid grid-cols-2 gap-2">
        <div>
          <h3 className="mb-2">List : Things to Buy</h3>
          <TodoCard title="Add Todo" muted />
          <TodoCard title="Carrot" desc="Carrot improves eyesight." />
          <TodoCard title="Bicycle" desc="Bicycle makes commuting easier." />
        </div>

        <div>
          <h3 className="mb-2">List : Empty List</h3>
          <TodoCard title="Add Todo" muted />
        </div>
      </div>
    </div>
  );
}