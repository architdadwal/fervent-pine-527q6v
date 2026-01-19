import React from "react";

function List({ todoList }) {
  return;
  {
    <ul>
      {todoList.map((listItem) => (
        <li>{listItem.item} </li>
      ))}
    </ul>;
  }
}

export default List;s
