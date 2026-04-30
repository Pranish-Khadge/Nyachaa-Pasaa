import React from "react";
import AdminLayout from "../../layout/AdminLayout";
import AdminItem from "./AdminItem";
import PrimaryButton from "../../PrimaryButton";
import { NavLink } from "react-router-dom";

export default function Fish() {
  return (
    <AdminLayout>
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-white">Fishes</h1>
        <AdminItem />
        <div className="flex justify-center py-4">
          <NavLink to={"/additem"}>
            <PrimaryButton text="Add item" />
          </NavLink>
        </div>
      </div>
    </AdminLayout>
  );
}
