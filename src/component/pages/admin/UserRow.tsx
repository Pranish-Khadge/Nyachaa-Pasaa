import { NavLink } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function UserRow(props) {
  // Function to delete a user
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await axios.delete(`http://localhost:5000/users/${id}`);
      toast.success("User deleted successfully");

      // ✅ Update UI by removing the deleted user
      if (props.onDelete) {
        props.onDelete(id);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete user");
    }
  };

  return (
    <>
      {props.userData &&
        props.userData.map((data, index) => {
          return (
            <tr key={index}>
              <td className="px-6 py-3 text-center text-xs font-medium text-white  tracking-wider">
                {data.username}
              </td>
              <td className="px-6 py-3 text-center text-xs font-medium text-white  tracking-wider">
                {data.email}
              </td>
              <td className="px-6 py-3 text-center text-xs font-medium text-white  tracking-wider">
                {data.phone}
              </td>
              <td className="px-6 py-3 text-center text-xs font-medium text-white  tracking-wider">
                {data.location}
              </td>
              <td className="px-6 py-3  text-center text-xs font-medium text-white flex gap-5 justify-center tracking-wider">
                <NavLink to={`/admin/user/edit/${data.id}`}>
                  <button className="bg-green-700 px-5 py-2 rounded-lg">
                    EDIT
                  </button>
                </NavLink>

                <button
                  className="del-btn bg-red-700 px-5 py-2 rounded-lg"
                  onClick={() => handleDelete(data.id)}
                >
                  DELETE
                </button>
              </td>
            </tr>
          );
        })}
    </>
  );
}

export default UserRow;
