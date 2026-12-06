import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addProject,
  updateProject,
  deleteProject,
  setStep,
} from "../redux/actions";

const Projects = () => {
  const dispatch = useDispatch();
  const projects = useSelector((state) => state.projects);

  return (
    <div>
      <h2>Add your Mini Projects</h2>
      {projects.map((project, index) => (
        <div key={index}>
          <input
            type="text"
            name="projectName"
            placeholder="Project Name"
            value={project.projectName}
            onChange={(e) =>
              dispatch(updateProject(index, "projectName", e.target.value))
            }
          />
          <input
            type="text"
            name="techStack"
            placeholder="Tech Stack"
            value={project.techStack}
            onChange={(e) =>
              dispatch(updateProject(index, "techStack", e.target.value))
            }
          />
          <input
            type="text"
            name="description"
            placeholder="Description"
            value={project.description}
            onChange={(e) =>
              dispatch(updateProject(index, "description", e.target.value))
            }
          />
          <button
            id="delete"
            type="button"
            onClick={() => dispatch(deleteProject(index))}
          >
            Delete
          </button>
        </div>
      ))}

      <button
        id="add_project"
        type="button"
        onClick={() => dispatch(addProject())}
      >
        Add Project
      </button>

      <div>
        <button id="back" onClick={() => dispatch(setStep(3))}>
          Back
        </button>
        <button id="next" onClick={() => dispatch(setStep(5))}>
          Next
        </button>
        <button id="save_continue" onClick={() => dispatch(setStep(5))}>
          Save and Continue
        </button>
      </div>
    </div>
  );
};

export default Projects;
