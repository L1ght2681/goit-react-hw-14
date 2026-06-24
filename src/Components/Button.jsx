import { Component } from 'react';

export default class Button extends Component {
  render() {
    return (
      <div style={{ textAlign: 'center', marginTop: '20px', marginBottom: '20px' }}>
        <button type="button" className="Button" onClick={this.props.onClick}>
          Load more
        </button>
      </div>
    );
  }
}
