import { Component } from "react";
import CardsView from "../CardsView/CardsView";
import ListView from "../ListView/ListView";
import IconSwitch from "../IconSwitch/IconSwitch";
import products from "../../products";

export default class Store extends Component {
  constructor(props) {
    super(props);
    this.state = {
      view: "view_module",
      products: products
    };
  }

  handleSwitch = () => {
    this.setState(({ view }) => ({
      view: view === "view_module" ? "view_list" : "view_module"
    }));
  };

  render() {
    const { view, products } = this.state;
    return (
      <div>
        <IconSwitch
          icon={view === "view_module" ? "view_list" : "view_module"}
          onSwitch={this.handleSwitch}
        />
        {view === "view_module" ? (
          <CardsView products={products} />
        ) : (
          <ListView products={products} />
        )}
      </div>
    );
  }
}
