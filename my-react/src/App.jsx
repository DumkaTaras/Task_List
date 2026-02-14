import React, { Component } from "react";
import { useState } from "react";
import TaskList from "./TaskList/Task_List";
import NameForm from "./Product_List/product_List";


const App = () => {
  return (
    <div className="k">
      {/* <NameForm/>
      <br />
      <hr /> */}
      <TaskList/>
    </div>
  );
};

export default App;
