
import "./ProfileCard.css";

interface ProfileCardProps {
  name: string;
  role: string;
}

const ProfileCard = ({ name, role }: ProfileCardProps) => {
  return (
    <div className="profile-card">
      <h2>{name}</h2>
      <p>{role}</p>
    </div>
  );
};

export default ProfileCard;
