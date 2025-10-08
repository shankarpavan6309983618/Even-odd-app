// Write your code here
import {Component} from 'react'
import './index.css'

class EvenOddAPP extends Component {
  state = {count: 0}

  onIncrement = () => {
    const randomNumber = Math.ceil(Math.random() * 100)
    this.setState(prevState => ({count: prevState.count + randomNumber}))
  }

  render() {
    const {count} = this.state
    const isEven = count % 2 === 0
    const evenOddText = isEven ? 'Count is Even' : 'Count is Odd'

    return (
      <div className="app-container">
        <div className="counter-container">
          <h1 className="heading">Count {count}</h1>
          <p className="count-type">{evenOddText}</p>
          <button type="button" className="button" onClick={this.onIncrement}>
            Increment
          </button>
          <p className="note">*Increase By Random Number Between 0 to 100</p>
        </div>
      </div>
    )
  }
}

export default EvenOddAPP
