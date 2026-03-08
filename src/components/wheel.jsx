import React from 'react';

import './wheel.css';

export default class Wheel extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedItem: null,
      isSpinning: false,
    };
    this.selectItem = this.selectItem.bind(this);
    this.handleTransitionEnd = this.handleTransitionEnd.bind(this);
  }

  // pick a random index taking weights into account
  selectItem() {
    if (this.state.selectedItem === null) {
      const selectedItem = this.getWeightedRandomIndex();
      this.setState({ selectedItem, isSpinning: true });
    } else {
      // reset so user can spin again
      this.setState({ selectedItem: null, isSpinning: false });
      setTimeout(this.selectItem, 500);
    }
  }

  // return an index based on weights supplied with each item
  getWeightedRandomIndex() {
    const items = this.props.items || [];
    // support old behaviour where items is array of strings
    const weights = items.map((it) => {
      if (it && typeof it === 'object' && typeof it.weight === 'number') {
        return it.weight;
      }
      return 1; // default weight
    });
    const total = weights.reduce((sum, w) => sum + w, 0);
    if (total <= 0) {
      return 0;
    }
    let r = Math.random() * total;
    for (let i = 0; i < weights.length; i++) {
      r -= weights[i];
      if (r <= 0) {
        return i;
      }
    }
    return items.length - 1;
  }

  // create a distinct color for each slice based on its index
  getColorForIndex(index, total) {
    if (!total) {
      return '#ffffff';
    }
    const hue = Math.round((index * 360) / total);
    return `hsl(${hue}, 80%, 60%)`;
  }

  // fire selection callback after the spin animation finishes
  handleTransitionEnd(event) {
    if (event.propertyName !== 'transform') {
      return;
    }
    const { isSpinning, selectedItem } = this.state;
    if (isSpinning && selectedItem !== null && this.props.onSelectItem) {
      this.props.onSelectItem(selectedItem);
    }
    if (isSpinning) {
      this.setState({ isSpinning: false });
    }
  }

  render() {
  const { selectedItem } = this.state;
  const { items = [] } = this.props;

  const wheelVars = {
    "--nb-item": items.length,
    "--selected-item": selectedItem,
  };

  const spinning = selectedItem !== null ? "spinning" : "";

  return (
    <div className="wheel-container">

      <div
        className={`wheel ${spinning}`}
        style={wheelVars}
        onTransitionEnd={this.handleTransitionEnd}
      >
        {items.map((item, index) => {
          const label =
            item && typeof item === "object" ? item.label || "" : item;

          const color = this.getColorForIndex(index, items.length);

          return (
            <div
              className="wheel-item"
              key={index}
              style={{ "--item-nb": index, "--item-color": color }}
            >
              {label}
            </div>
          );
        })}
      </div>

      {/* CENTER SPIN BUTTON */}
      <button className="spin-button" onClick={this.selectItem}>
        SPIN
      </button>

    </div>
  );
}
}
