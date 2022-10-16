import React from 'react';

export class Square extends React.Component<any, {value: string}> {
  constructor(props: any) {
    super(props);
    this.state = {
      value: ''
    }

    this.changeValue = this.changeValue.bind(this);
  }

  // static getDerivedStateFromProps(props, state) {
  //   console.log('Derived state')
  //   return {value: 'd'}
  // }

  changeValue() {
    const value = this.state.value === '' ? 'X' : '';
    this.setState({
      value: value
    });
  }

  

  

  render() {
    return (
      <div className='square' onClick={this.changeValue} style={{color: 'red', width: '100%', height: '100%'}}>
        {this.state.value}
      </div>
    )
  }
}