import { FaRegUserCircle } from "react-icons/fa";
import { CiEdit } from "react-icons/ci";
export default function TodoCard({ title, desc, muted }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-8 mb-3 w-[70%] flex justify-between">
  <div>
        <div className="flex gap-2 items-center">
        <span><FaRegUserCircle /></span>
         <h4 className="font-medium">{title}</h4>
         </div>
     

      {desc && (
        <p className="text-sm text-gray-400 mt-1">{desc}</p>
      )}

      {muted && (
        <div>
 <p className="text-sm text-gray-500 mt-1">
          Add Todo Description
        </p>



        </div>

        
       
      )}
  </div>
  <span><CiEdit /></span>
    </div>
  );
}