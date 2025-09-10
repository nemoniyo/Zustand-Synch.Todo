import React, { useState } from "react";
import { useTodo } from "./store/store";
import { Edit, Info, Trash } from "lucide-react";

const App = () => {
  const { data, addUser, showData, editUser, deleteUser } = useTodo((state) => state);
  const [searchTerm, setSearchTerm] = useState("");
  const [addModal, setAddModal] = useState(false);
  const [editModal, setEditModal] = useState(null);
  const [infoModal, setInfoModal] = useState(null);

  const handleAdd = (e) => {
    e.preventDefault();
    const name = e.target.addName.value.trim();
    const age = e.target.addAge.value.trim();
    if (!name || !age) return;
    const newUser = {
      id: Date.now(),
      name,
      age,
      status: false,
    };
    addUser(newUser);
    e.target.reset();
    setAddModal(false);
  };

  const handleEdit = (e) => {
    e.preventDefault();
    const name = e.target.editName.value.trim();
    const age = e.target.editAge.value.trim();
    if (!name || !age) return;
    const updated = { ...editModal, name, age };
    editUser(updated);
    setEditModal(null);
  };

  const filteredData = data.filter((u) =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="p-[25px] flex gap-[100px] items-center">
        <button
          onClick={() => setAddModal(true)}
          className="w-[150px] h-[55px] bg-[dodgerblue] text-[whitesmoke] text-[22px] rounded hover:opacity-75 transition-all duration-500"
        >
          Add +
        </button>
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-[250px] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-500"
        />
      </div>

      <div className="flex flex-wrap gap-[70px] p-[20px]">
        {filteredData.map((e) => (
          <div
            key={e.id}
            className="w-[400px] h-[200px] border-[2px] border-[whitesmoke] rounded flex gap-[50px] p-[25px] shadow-lg"
          >
            <div className="flex flex-col gap-[20px] w-[50%]">
              <h1 className="text-[24px] font-[500]">{e.name}</h1>
              <p className="text-[20px] font-[500]">
                {e.status ? "ACTIVE" : "INACTIVE"}
              </p>
              <p className="text-[18px] font-[400]">Age: {e.age}</p>
            </div>
            <div className="flex flex-col gap-[15px] items-center">
              <button
                className="text-[cornflowerblue]"
                onClick={() => setEditModal(e)}
              >
                <Edit />
              </button>
              <button
                className="text-[crimson]"
                onClick={() => deleteUser(e.id)}
              >
                <Trash/>
              </button>

              <input
                type="checkbox"
                checked={e.status}
                onChange={() => editUser({ ...e, status: !e.status })}
                className="w-[20px] h-[20px]"
              />
              <button
                className="text-[darkorange]"
                onClick={() => setInfoModal(showData(e.id))}
              >
                <Info />
              </button>
            </div>
          </div>
        ))}
      </div>

      {addModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
          <form
            onSubmit={handleAdd}
            className="bg-white p-[20px] rounded shadow-lg flex flex-col gap-[15px] w-[350px]"
          >
            <h2 className="text-[22px] font-[600]">Add User</h2>
            <input
              name="addName"
              placeholder="Name"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-500"
            />
            <input
              name="addAge"
              placeholder="Age"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-500"
            />
            <div className="flex gap-[5px]">
              <button
                type="button"
                onClick={() => setAddModal(false)}
                className="w-1/2 bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 rounded transition-all duration-500"
              >
                Close
              </button>
              <button
                type="submit"
                className="w-1/2 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded transition-all duration-500"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      {editModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
          <form
            onSubmit={handleEdit}
            className="bg-white p-[20px] rounded shadow-lg flex flex-col gap-[15px] w-[350px]"
          >
            <h2 className="text-[22px] font-[600]">Edit User</h2>
            <input
              name="editName"
              defaultValue={editModal.name}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-500"
            />
            <input
              name="editAge"
              defaultValue={editModal.age}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-500"
            />
            <div className="flex gap-[5px]">
              <button
                type="button"
                onClick={() => setEditModal(null)}
                className="w-1/2 bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 rounded transition-all duration-500"
              >
                Close
              </button>
              <button
                type="submit"
                className="w-1/2 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded transition-all duration-500"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      {infoModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white p-[20px] rounded shadow-lg flex flex-col gap-[15px] w-[350px]">
            <h2 className="text-[22px] font-[600]">User Info</h2>
            <p>
              <b>Name: </b>
              {infoModal.name}
            </p>
            <p>
              <b>Status: </b>
              {infoModal.status ? "ACTIVE" : "INACTIVE"}
            </p>
            <p>
              <b>Age: </b>
              {infoModal.age}
            </p>
            <button
              onClick={() => setInfoModal(null)}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 rounded transition-all duration-500 w-full"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
