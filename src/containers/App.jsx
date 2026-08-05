import React, { useState, useEffect } from "react";
import CardList from "../components/CardList";
import SearchBox from "../components/SearchBox";
import Scroll from "../components/Scroll";

function App() {
  //array destructuring
  //const [state,function] = useState(initialState)
  const [aliens, setAliens] = useState([]);
  const [searchField, setSearchField] = useState("");

  //only run useEffect initially when component mounts/when app is rendered, if you want to run it only once like componentDidMount, pass an empty array as second argument
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        return response.json();
      })
      .then((users) => setAliens(users));
    console.log("useEffect called");
    console.log(aliens, searchField);
  }, []); //empty array means it will run only once like componentDidMount

  const onSearchChange = (event) => {
    //this.setState({ searchField: event.target.value });
    setSearchField(event.target.value);
  };
  //const { aliens, searchField } = this.state;

  const filteredAliens = aliens.filter((alien) => {
    return alien.name.toLowerCase().includes(searchField.toLowerCase());
  });
  console.log("render called");
  if (aliens.length === 0) {
    return <h1>Loading...</h1>;
  } else {
    return (
      <div className="tc">
        <h1 className="f1"> Alien Friends</h1>
        <SearchBox onSearchChange={onSearchChange} />
        <Scroll>
          <CardList aliens={filteredAliens} />
        </Scroll>
      </div>
    );
  }
}

export default App;
