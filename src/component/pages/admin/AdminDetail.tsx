import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { PiKeyReturn } from "react-icons/pi";
import AdminLayout from "../../layout/AdminLayout";

import details from "../../../../db.json";

export default function Detail() {
  const param = useParams();

  const data = details.filter((data) => data.id == param.id)[0];

  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <AdminLayout>
      <div className="">
        <div className="main max-w-[1380px] pt-20 h-40vh flex justify-between gap-8">
          <div className="picture  flex-7 flex flex-col">
            <div className="main-image flex-10">
              <img src={data.image} />
            </div>
            <div className=" pt-5  flex gap-20 justify-between">
              <div className="bg-amber-50 flex-4">img1</div>
              <div className="bg-amber-50 flex-4">img2</div>
              <div className="bg-amber-50 flex-4">img3</div>
            </div>
          </div>
          <div className="description text-center flex-5 flex flex-col border-3">
            <button onClick={handleGoBack}>
              <PiKeyReturn className="h-10 w-10 cursor-pointer" />
            </button>

            <div className="name flex-3">
              <h2 className="title text-5xl flex justify-center py-10">
                {data.name}
              </h2>
            </div>
            <div className="details flex-5 font-bold">{data.descrption}</div>
            <div className="cost flex-1 py-10 font-bold">
              Price: {data.price}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
