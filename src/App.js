import './App.css';
import React from 'react';

function Person(props) {
  return <h1>Hello, {props.name}</h1>;
}

function Person1() {
  return (
    <>
      <h1>PERSON 2</h1>
    </>
  );
}

function App() {
  return (
    <>
      <Person name="Alice" />
      <Person1 />
    </>
  );
}

export default App;