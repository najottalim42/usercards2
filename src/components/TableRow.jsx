import React from "react";
import "../App.css";

function TableRow({ user, onDelete }) {
  return (
    <tr>
      <td>{user.id}</td>
      <td>
        <img
          src={user.image}
          alt={user.name}
          width="45"
          height="45"
          style={{ borderRadius: "50%", objectFit: "cover" }}
        />
      </td>
      <td>{user.name}</td>
      <td>{user.lastname}</td>
      <td>{user.job}</td>
      <td>{user.age}</td>
      <td className="actions-cell">
        <button type="button" className="btn btn-edit">
          Edit
        </button>
        <button
          type="button"
          className="btn btn-delete"
          onClick={() => onDelete(user.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default TableRow;