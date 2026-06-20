function ProfileMark({ photo, name, fullName }) {
  return (
    <div className="profile-mark">
      <img src={photo} alt={fullName} />
      <span>{name}</span>
    </div>
  );
}

export default ProfileMark;
