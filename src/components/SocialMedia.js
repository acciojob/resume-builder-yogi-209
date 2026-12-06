import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addSocial,
  updateSocial,
  deleteSocial,
  setStep,
} from "../redux/actions";

const SocialMedia = () => {
  const dispatch = useDispatch();
  const socialMedia = useSelector((state) => state.socialMedia);
  const fullState = useSelector((state) => state);

  const handleSaveAndFinish = () => {
    localStorage.setItem("savedResume", JSON.stringify(fullState));
    dispatch(setStep(6));
  };

  return (
    <div>
      <h2>Add your Social Media Links</h2>
      {socialMedia.map((link, index) => (
        <div key={index}>
          <input
            type="text"
            name="Social"
            placeholder="Social Media URL"
            value={link}
            onChange={(e) => dispatch(updateSocial(index, e.target.value))}
          />
          <button
            id="delete"
            type="button"
            onClick={() => dispatch(deleteSocial(index))}
          >
            Delete
          </button>
        </div>
      ))}

      <button
        id="add_social"
        type="button"
        onClick={() => dispatch(addSocial())}
      >
        Add Social
      </button>

      <div>
        <button id="back" onClick={() => dispatch(setStep(4))}>
          Back
        </button>
        <button id="next" onClick={handleSaveAndFinish}>
          Next
        </button>
        <button id="save_continue" onClick={handleSaveAndFinish}>
          Save and Continue
        </button>
      </div>
    </div>
  );
};

export default SocialMedia;
