import React from "react";
import FishRow from "./FishRow";

export default function AdminItem() {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-gray-700">
      <table className="min-w-full table-fixed divide-y divide-gray-700">
        <thead className="bg-gray-800 sticky top-0 z-10">
          <tr>
            <th className="px-6 py-3 w-[55%] text-center text-xs font-medium text-gray-300 uppercase tracking-wider">
              Fish
            </th>
            <th className="px-6 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider">
              Quantity
            </th>
            <th className="px-6 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider">
              Price
            </th>
            <th className="px-6 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider">
              Action
            </th>
          </tr>
        </thead>
        <tbody className="bg-gray-900 divide-y divide-gray-700">
          <FishRow />
        </tbody>
      </table>
    </div>
  );
}
