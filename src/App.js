import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    //  State
    this.state = {
      Person: {
        fullName: "Ronald Mwangi",
        bio: "Passionate developer building modern web apps.",
        imgSrc: "/developer-avatar.jpg",
        profession: "Software Developer Avatar",
      },
      shows: false,
      timeSinceMount: 0,
    };
  }

  //  Lifecycle: runs after component mounts
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1,
      }));
    }, 1000);
  }

  // Cleanup 
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  // Toggle function
  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { Person, shows, timeSinceMount } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>

        {/* Toggle Button */}
        <button onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {/* Profile Display */}
        {shows && (
          <div style={{ marginTop: "20px" }}>
            <img src={Person.imgSrc} alt="profile" />
            <h2>{Person.fullName}</h2>
            <p>{Person.bio}</p>
            <h4>{Person.profession}</h4>
          </div>
        )}

        {/* Timer */}
        <p style={{ marginTop: "20px" }}>
          Time since component mounted: {timeSinceMount} seconds
        </p>

      </div>
    );
  }
}

export default App;