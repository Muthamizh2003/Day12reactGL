import "./App.css";

import ThemeSwitcher from "./components/ThemeSwitcher";
import WorkoutTracker from "./components/WorkoutTracker";
import ProductList from "./components/ProductList";
import OfflineBanner from "./components/OfflineBanner";

function App() {

  return (
    <div className="App">

      <OfflineBanner />

      <h1>
        Day 15 React Challenge Project
      </h1>

      <ThemeSwitcher />

      <hr />

      <WorkoutTracker />

      <hr />

      <ProductList />

    </div>
  );
}

export default App;