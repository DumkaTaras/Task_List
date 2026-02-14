import React, { Component } from "react";
import { useState } from "react";

class NameForm extends Component {
  state = {
    items: [""],
    product: "",
    counter: 0,
  };

  buyProduct = (event) => {
    this.setState({ product: event.target.value });
  };

  addProduct = () => {
    this.setState({
      items: [...this.state.items, this.state.product],
    });
    this.setState({ counter: 1 });
  };

  render() {
    let counter = this.state.counter;
    let array = this.state.items;
    let productNum = 1;
    
    for (let i = 0; i < array.length; i++) {
 if (array[i]==array[i+1]) {
        productNum+=1;
        array = array.pop();
      }
    }

    for (let i = 0; i < array.length; i++) {
      if (array[i] == "") {
        array = array.shift(array[i]);
      }
    }
    console.log(this.state.items);
    return (
      <div className="Main">
        <h2>Список покупок</h2>
        <input
          type="text"
          // value={this.state.product}
          placeholder="Запишіть покупку у список"
          onChange={this.buyProduct}
        />
        <button onClick={this.addProduct}>Купити</button>
        <p>
          Покупки:
          {this.state.items.map((el, id) => (
            <div className="myProducts">
              <span key={id}>
                {counter++}.{el}
              </span>
            </div>
          ))}{" "}
        </p>
      </div>
    );
  }
}
export default NameForm;