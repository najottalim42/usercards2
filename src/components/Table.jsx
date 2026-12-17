import React, { useState } from "react";
import TableRow from "./TableRow";
import "../App.css";

function Table({ users }) {
  const [list, setList] = useState(users);
  const [showModal, setShowModal] = useState(false);

  function handleDelete(id) {
    setList(list.filter((item) => item.id !== id));
  }

  return (
    <div className="container">
      <button
        type="button"
        className="btn btn-add"
        onClick={() => setShowModal(true)}
      >
        Add
      </button>

      <div className="table-wrapper">
        <table className="user-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Rasm</th>
              <th>Ism</th>
              <th>Familiya</th>
              <th>Kasbi</th>
              <th>Age</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((user) => (
              <TableRow key={user.id} user={user} onDelete={handleDelete} />
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Yangi foydalanuvchi</h2>

            <form>
              <input type="text" placeholder="Ism" />
              <input type="text" placeholder="Familiya" />
              <input type="text" placeholder="Kasbi" />
              <input type="number" placeholder="Age" />
              <input type="text" placeholder="Rasm linki" />

              <div className="modal-buttons">
                <button type="button" className="btn btn-save">
                  Saqlash
                </button>
                <button
                  type="button"
                  className="btn btn-delete"
                  onClick={() => setShowModal(false)}
                >
                  Yopish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Table;