import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addSkill,
  updateSkill,
  deleteSkill,
  setStep,
} from "../redux/actions";

const Skills = () => {
  const dispatch = useDispatch();
  const skills = useSelector((state) => state.skills);

  return (
    <div>
      <h2>Add your Skills</h2>
      {skills.map((skill, index) => (
        <div key={index}>
          <input
            type="text"
            name="skill"
            placeholder="Skill"
            value={skill}
            onChange={(e) => dispatch(updateSkill(index, e.target.value))}
          />
          <button
            id="delete_skill"
            type="button"
            onClick={() => dispatch(deleteSkill(index))}
          >
            Delete Skill
          </button>
        </div>
      ))}

      <button
        id="add_skill"
        type="button"
        onClick={() => dispatch(addSkill())}
      >
        Add Skill
      </button>

      <div>
        <button id="back" onClick={() => dispatch(setStep(2))}>
          Back
        </button>
        <button id="next" onClick={() => dispatch(setStep(4))}>
          Next
        </button>
        <button id="save_continue" onClick={() => dispatch(setStep(4))}>
          Save and Continue
        </button>
      </div>
    </div>
  );
};

export default Skills;
