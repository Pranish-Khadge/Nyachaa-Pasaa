import React, { useEffect, useState } from "react";
import AdminLayout from "../../layout/AdminLayout";
import UserRow from "./UserRow";
import { getAllUsers } from "../../../services/userDb";

export default function User() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getAllUsers().then((response) => {
      setUsers(response);
    });
  }, []);

  return (
    <div>
      <AdminLayout>
        <div>
          <table className="min-w-full table-fixed divide-y divide-gray-200 border">
            <thead className="bg-gray-100 ">
              <tr>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Username
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Number
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Location
                </th>

                <th className="px-6 py-3 text-center text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              <UserRow userData={users} />
            </tbody>
          </table>
        </div>
      </AdminLayout>
    </div>
  );
}
