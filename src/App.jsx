import "./App.css";
import Header from "./components/Header";
import GameContainer from "./gameContainer/GameContainer";

function App() {
  return (
    <>
      <Header />
      <main className="w-full mt-6 flex justify-center">
        <GameContainer />
      </main>
    </>
  );
}

export default App;
