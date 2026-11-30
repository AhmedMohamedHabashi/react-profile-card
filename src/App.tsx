
import ProfileCard from "./components/ProfileCard";
import "./App.css";

const App = () => (
  <div className="app">
    <h1>Our Team</h1>

    <ProfileCard
      name="Ahmed Habashi"
      role="Flutter Developer"
      age={24}
    />

    <ProfileCard
      name="Osama Mohamed"
      role="React Developer"
      age={23}
    />

    <ProfileCard
      name="Ahmed Khamis"
      role="UI/UX Designer"
      age={23}
    />
  </div>
);

export default App;
