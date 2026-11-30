
import "./ProfileCard.css";

interface ProfileCardProps {
  name: string;
  role: string;
  age: number;
}

const ProfileCard = ({ name, role, age }: ProfileCardProps) => {
  return (
    <div className="profile-card">
      <h2>{name}</h2>
      <p>{role}</p>
      <p>Age: {age}</p>
    </div>
  );
};

export default ProfileCard;
