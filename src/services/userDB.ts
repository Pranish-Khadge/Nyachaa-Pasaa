import axios from "axios";

const API_BASE = "http://localhost:5000"; // Adjust port as needed

export const getUsers = async () => {
  try {
    const response = await fetch(`${API_BASE}/users`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching users:", error);
    return [];
  }
};

export const getAllUsers = async () => {
  const response = await axios.get("http://localhost:5000/users");
  return response.data;
};

export const getUserById = async (id) => {
  const response = await axios.get(`http://localhost:5000/users/${id}`);
  return response.data;
};

export const updateUser = async (id, userData) => {
  try {
    const response = await axios.put(
      `http://localhost:5000/users/${id}`,
      userData
    );
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const deleteUser = async (id) => {
  try {
    const response = await axios.delete(`http://localhost:5000/users/${id}`);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const addUser = async (user: any) => {
  try {
    const response = await fetch(`${API_BASE}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });
    return await response.json();
  } catch (error) {
    console.error("Error adding user:", error);
    throw error;
  }
};

export const getUserByUsernameAndPassword = async (
  username: string,
  password: string
) => {
  try {
    const users = await getUsers();
    return users.find(
      (u: any) => u.username === username && u.password === password
    );
  } catch (error) {
    console.error("Error finding user:", error);
    return null;
  }
};
