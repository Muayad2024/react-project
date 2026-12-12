function App() {
  return (
    <div className="App">
      <Greeting isLoggedIn={true} />
    </div>
  );
}

export default App;


function Greeting({ isLoggedIn }) {
  if (isLoggedIn) {
    return <h1>Welcome back!</h1>;
  }
  return <h1>Please sign in</h1>;
}