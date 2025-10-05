import { useAuth } from "./context/AuthContext";

const Profile = () => {
  const { profile } = useAuth();
  return (
    <div>
      Profile
      <div>{profile.name}</div>
    </div>
  );
};

export default Profile;
