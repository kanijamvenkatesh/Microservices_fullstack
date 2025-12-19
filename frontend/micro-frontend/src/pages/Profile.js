import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { getCustomerByUsernameApi } from "../api/customerApi";
import "../styles/profile.css";

export default function Profile() {
  const username = localStorage.getItem("username");
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (username) {
      getCustomerByUsernameApi(username)
        .then((res) => setProfile(res.data))
        .catch(() => setProfile(null));
    }
  }, [username]);

  return (
    <>
      <Header />

      <div className="profile-page">
        <div className="profile-card">
          <h2 className="profile-title">User Profile</h2>

          <div className="profile-row">
            <span>Username: </span> {username}
          </div>

          {profile ? (
            <>
              <div className="profile-row">
                <span>Name: </span> {profile.name}
              </div>

              <div className="profile-row">
                <span>Email: </span> {profile.email}
              </div>

              <div className="profile-row">
                <span>Phone: </span> {profile.phone}
              </div>
            </>
          ) : (
            <p style={{ textAlign: "center" }}>No profile found.</p>
          )}
        </div>
      </div>
    </>
  );
}
