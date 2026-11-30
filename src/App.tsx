
import ProfileCard from "./components/ProfileCard";
import "./App.css";

const App = () => (
  <div className="app">
    <h1>Our Team</h1>

    <ProfileCard
      name="Ahmed Habashi"
      role="Flutter Developer" />

    <ProfileCard
      name="Mohamed Adel"
      role="React Developer" />

    <ProfileCard
      name="Omar Ali"
      role="UI/UX Designer" />
  </div>
)

export default App;
