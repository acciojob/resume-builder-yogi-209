import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addEducation,
  updateEducation,
  deleteEducation,
  setStep,
} from "../redux/actions";

const Education = () => {
  const dispatch = useDispatch();
  const educationList = useSelector((state) => state.education);

  return (
    <div>
      <h2>Add your Education Details</h2>
      {educationList.map((edu, index) => (
        <div key={index}>
          <input
            type="text"
            name="courseName"
            placeholder="Course Name"
            value={edu.courseName}
            onChange={(e) =>
              dispatch(updateEducation(index, "courseName", e.target.value))
            }
          />
          <input
            type="text"
            name="completionYear"
            placeholder="Completion Year"
            value={edu.completionYear}
            onChange={(e) =>
              dispatch(updateEducation(index, "completionYear", e.target.value))
            }
          />
          <input
            type="text"
            name="college"
            placeholder="College/School"
            value={edu.college}
            onChange={(e) =>
              dispatch(updateEducation(index, "college", e.target.value))
            }
          />
          <input
            type="text"
            name="percentage"
            placeholder="Percentage"
            value={edu.percentage}
            onChange={(e) =>
              dispatch(updateEducation(index, "percentage", e.target.value))
            }
          />
          <button
            id="delete"
            type="button"
            onClick={() => dispatch(deleteEducation(index))}
          >
            Delete
          </button>
        </div>
      ))}

      <button
        id="add_education"
        type="button"
        onClick={() => dispatch(addEducation())}
      >
        Add Education
      </button>

      <div>
        <button id="back" onClick={() => dispatch(setStep(1))}>
          Back
        </button>
        <button id="next" onClick={() => dispatch(setStep(3))}>
          Next
        </button>
        <button id="save_continue" onClick={() => dispatch(setStep(3))}>
          Save and Continue
        </button>
      </div>
    </div>
  );
};

export default Education;
