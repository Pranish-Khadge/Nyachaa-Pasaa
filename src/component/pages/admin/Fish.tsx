import React from "react";
import AdminLayout from "../../layout/AdminLayout";
import Item from "../../sections/Item";
import { NavLink } from "react-router-dom";
import AdminItem from "./AdminItem";
import PrimaryButton from "../../PrimaryButton";

export default function Fish() {
  return (
    <div>
      <AdminLayout>
        <div className="flex flex-col">
          <h1 className="title flex "> Fishes</h1>
          <div>
            <AdminItem />
            <div className="  flex py-5 justify-center">
              <NavLink to={"/additem"}>
                <PrimaryButton text="Add item" />
              </NavLink>
            </div>
          </div>
        </div>
      </AdminLayout>
    </div>
  );
}
