import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import FishRow from "./FishRow";

export default function AdminItem() {
  return (
    <>
      <table className="min-w-full table-fixed divide-y divide-gray-200 border">
        <thead className="bg-gray-100 ">
          <tr>
            <th className="px-6 py-3 w-[70%] text-center text-xs font-medium text-gray-600 uppercase tracking-wider">
              Fish
            </th>
            <th className="px-6 py-3 text-center text-xs font-medium text-gray-600 uppercase tracking-wider">
              Quantity
            </th>

            <th className="px-6 py-3 text-center text-xs font-medium text-gray-600 uppercase tracking-wider">
              Price
            </th>
            <th className="px-6 py-3 text-center text-xs font-medium text-gray-600 uppercase tracking-wider">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          <FishRow />
        </tbody>
      </table>
    </>
  );
}
