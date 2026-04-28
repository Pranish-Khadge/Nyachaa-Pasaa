import React from "react";
import { PiKeyReturn } from "react-icons/pi";
import { useNavigate } from "react-router-dom";

function ReturnBtn() {
  const navigate = useNavigate();
  const handleGoBack = () => {
    navigate(-1);
  };
  return (
    <div>
      <button onClick={handleGoBack}>
        <PiKeyReturn className="h-10 w-10 cursor-pointer" />
      </button>
    </div>
  );
}

export default ReturnBtn;
