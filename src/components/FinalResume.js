import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setStep, loadResume } from "../redux/actions";

const FinalResume = () => {
  const dispatch = useDispatch();
  const resume = useSelector((state) => state);
  const { profile, education, skills, projects, socialMedia } = resume;

  const handleSaveToDB = () => {
    localStorage.setItem("savedResume", JSON.stringify(resume));
    alert("Resume saved successfully!");
  };

  const handleLoadFromDB = () => {
    const saved = localStorage.getItem("savedResume");
    if (saved) {
      dispatch(loadResume(JSON.parse(saved)));
    }
  };

  return (
    <div>
      <div>
        <button id="back" onClick={() => dispatch(setStep(5))}>
          Back
        </button>
        <button onClick={handleSaveToDB}>Save Resume</button>
        <button onClick={handleLoadFromDB}>Load Resume</button>
      </div>

      <hr />

      {/* Profile Section */}
      <div>
        {profile.url && (
          <img
            src={profile.url}
            alt="Profile"
            style={{ width: "100px", height: "100px", objectFit: "cover" }}
          />
        )}
        <h1>
          {profile.fname} {profile.lname}
        </h1>
        <p>Phone: {profile.phone}</p>
        <p>Address: {profile.address}</p>
      </div>

      {/* Education Section */}
      <div>
        <h3>Education</h3>
        {education.map((edu, idx) => (
          <div key={idx}>
            <p>
              <strong>{edu.courseName}</strong> - {edu.college} (
              {edu.completionYear}) | Percentage: {edu.percentage}
            </p>
          </div>
        ))}
      </div>

      {/* Skills Section */}
      <div>
        <h3>Skills</h3>
        <ul>
          {skills.filter(Boolean).map((skill, idx) => (
            <li key={idx}>{skill}</li>
          ))}
        </ul>
      </div>

      {/* Projects Section */}
      <div>
        <h3>Projects</h3>
        {projects.map((proj, idx) => (
          <div key={idx}>
            <h4>{proj.projectName}</h4>
            <p>Tech Stack: {proj.techStack}</p>
            <p>{proj.description}</p>
          </div>
        ))}
      </div>

      {/* Social Media Section */}
      <div>
        <h3>Social Media</h3>
        <ul>
          {socialMedia.filter(Boolean).map((link, idx) => (
            <li key={idx}>
              <a href={link} target="_blank" rel="noreferrer">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FinalResume;
