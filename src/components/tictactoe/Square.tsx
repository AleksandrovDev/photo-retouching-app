import React from 'react';

export class Square extends React.Component<any, {value: string}> {
  render() {
    return (
      <div
      className='square'
      onClick={() => this.props.onClick()}
      style={{color: 'red', width: '100%', height: '100%'}}>
        {this.props.value}
      </div>
    )
  }
}