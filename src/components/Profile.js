import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateProfile, setStep } from "../redux/actions";

const Profile = () => {
  const dispatch = useDispatch();
  const profile = useSelector((state) => state.profile);

  const handleChange = (e) => {
    dispatch(updateProfile(e.target.name, e.target.value));
  };

  return (
    <div>
      <h2>Add your profile details</h2>
      <input
        type="text"
        name="fname"
        placeholder="First Name"
        value={profile.fname}
        onChange={handleChange}
      />
      <input
        type="text"
        name="lname"
        placeholder="Last Name"
        value={profile.lname}
        onChange={handleChange}
      />
      <input
        type="text"
        name="phone"
        placeholder="Phone Number"
        value={profile.phone}
        onChange={handleChange}
      />
      <input
        type="text"
        name="address"
        placeholder="Address"
        value={profile.address}
        onChange={handleChange}
      />
      <input
        type="text"
        name="url"
        placeholder="Profile Image URL"
        value={profile.url}
        onChange={handleChange}
      />

      <div>
        <button id="back" disabled>
          Back
        </button>
        <button id="next" onClick={() => dispatch(setStep(2))}>
          Next
        </button>
        <button id="save_continue" onClick={() => dispatch(setStep(2))}>
          Save and Continue
        </button>
      </div>
    </div>
  );
};

export default Profile;
