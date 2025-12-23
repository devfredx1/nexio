// import React from 'react'
// import ProfilePage from './ProfilePage'
// import ProfileDetails from './ProfileDetails'

// const Profile = () => {
//   return (
//      <div>
//       <ProfilePage />
//       <ProfileDetails />
//     </div>
//   )
// }

// export default Profile


import { useEffect, useState } from "react";
import ProfilePage from "./ProfilePage";
import ProfileDetails from "./ProfileDetails";
import { apiRequest } from "../utils/api";
import toast from "react-hot-toast";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await apiRequest("/api/users/me");
        setUser(data);
      } catch (err) {
        toast.error(err.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading profile...
      </div>
    );
  }

  return (
    <div>
      {user && <ProfilePage user={user} />}
      {user && <ProfileDetails user={user} />}
    </div>
  );
};

export default Profile;

