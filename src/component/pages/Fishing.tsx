import { NavLink } from "react-router-dom";
import AppLayout from "../layout/AppLayout";
import Item from "../sections/Item";
import FishingHead from "../sections/FishingHead";

export default function Fishing() {
  return (
    <>
      <AppLayout>
        <div className="max-w-[1380px] mx-auto px-4">
          <FishingHead text="Fishing Zone" />
          <Item />
        </div>
      </AppLayout>
    </>
  );
}
