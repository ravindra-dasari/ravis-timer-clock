import {Component} from 'react'
import './index.css'

class DigitalTimer extends Component {
  state = {
    isRunning: false,
    timerLimit: 25, // user-set limit
    minutes: 25, // countdown minutes
    seconds: 0,
  }

  componentWillUnmount() {
    clearInterval(this.timerId)
  }

  tick = () => {
    this.setState(prev => {
      const {minutes, seconds} = prev

      if (seconds > 0) {
        return {seconds: seconds - 1}
      }

      if (minutes > 0 && seconds === 0) {
        return {
          minutes: minutes - 1,
          seconds: 59,
        }
      }

      clearInterval(this.timerId)
      return {isRunning: false}
    })
  }

  onStartPause = () => {
    const {isRunning} = this.state
    if (isRunning) {
      clearInterval(this.timerId)
      this.setState({isRunning: false})
    } else {
      this.timerId = setInterval(this.tick, 1000)
      this.setState({isRunning: true})
    }
  }

  onReset = () => {
    clearInterval(this.timerId)
    this.setState({
      isRunning: false,
      minutes: 25,
      seconds: 0,
      timerLimit: 25,
    })
  }

  onIncrement = () => {
    this.setState(prev => {
      if (!prev.isRunning) {
        return {
          timerLimit: prev.timerLimit + 1,
          minutes: prev.timerLimit + 1, // sync countdown
          seconds: 0,
        }
      }
      return null
    })
  }

  onDecrement = () => {
    this.setState(prev => {
      if (!prev.isRunning && prev.timerLimit > 1) {
        return {
          timerLimit: prev.timerLimit - 1,
          minutes: prev.timerLimit - 1, // sync countdown
          seconds: 0,
        }
      }
      return null
    })
  }

  formatTime = () => {
    const {minutes, seconds} = this.state
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes
    const formattedSeconds = seconds < 10 ? `0${seconds}` : seconds
    return `${formattedMinutes}:${formattedSeconds}`
  }

  render() {
    const {isRunning, timerLimit} = this.state

    return (
      <div className="time-container">
        <h1 className="heading">Digital Timer</h1>
        <div className="cards">
          <div className="bg-container">
            <div className="timers">
              {/* countdown */}
              <h1 className="time">{this.formatTime()}</h1>
              <p className="time-state">{isRunning ? 'Running' : 'Paused'}</p>
            </div>
          </div>

          <div className="settings">
            <div className="time-set">
              <button
                type="button"
                className="play-state"
                onClick={this.onStartPause}
              >
                <img
                  src={
                    isRunning
                      ? 'https://assets.ccbp.in/frontend/react-js/pause-icon-img.png'
                      : 'https://assets.ccbp.in/frontend/react-js/play-icon-img.png'
                  }
                  alt={isRunning ? 'pause icon' : 'play icon'}
                  className="logo"
                />
                <p className="states">{isRunning ? 'Pause' : 'Start'}</p>
              </button>

              <button
                type="button"
                className="reset-state"
                onClick={this.onReset}
              >
                <img
                  src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png"
                  alt="reset icon"
                  className="logo"
                />
                <p className="states">Reset</p>
              </button>
            </div>

            <p className="time-limit">Set Timer limit</p>
            <div className="btns-container">
              <button
                type="button"
                onClick={this.onDecrement}
                disabled={isRunning}
              >
                -
              </button>

              {/* show fixed limit, not countdown */}
              <p className="limit-container">{timerLimit}</p>

              <button
                type="button"
                onClick={this.onIncrement}
                disabled={isRunning}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer
