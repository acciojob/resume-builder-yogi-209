import * as types from "./actionTypes";

export const setStep = (step) => ({
  type: types.SET_STEP,
  payload: step,
});

export const updateProfile = (field, value) => ({
  type: types.UPDATE_PROFILE,
  payload: { field, value },
});

// Education
export const addEducation = () => ({ type: types.ADD_EDUCATION });
export const updateEducation = (index, field, value) => ({
  type: types.UPDATE_EDUCATION,
  payload: { index, field, value },
});
export const deleteEducation = (index) => ({
  type: types.DELETE_EDUCATION,
  payload: index,
});

// Skills
export const addSkill = () => ({ type: types.ADD_SKILL });
export const updateSkill = (index, value) => ({
  type: types.UPDATE_SKILL,
  payload: { index, value },
});
export const deleteSkill = (index) => ({
  type: types.DELETE_SKILL,
  payload: index,
});

// Projects
export const addProject = () => ({ type: types.ADD_PROJECT });
export const updateProject = (index, field, value) => ({
  type: types.UPDATE_PROJECT,
  payload: { index, field, value },
});
export const deleteProject = (index) => ({
  type: types.DELETE_PROJECT,
  payload: index,
});

// Social Media
export const addSocial = () => ({ type: types.ADD_SOCIAL });
export const updateSocial = (index, value) => ({
  type: types.UPDATE_SOCIAL,
  payload: { index, value },
});
export const deleteSocial = (index) => ({
  type: types.DELETE_SOCIAL,
  payload: index,
});

// Load saved state
export const loadResume = (data) => ({
  type: types.LOAD_RESUME,
  payload: data,
});
