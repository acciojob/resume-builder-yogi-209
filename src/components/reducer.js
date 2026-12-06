import * as types from "./actionTypes";

const initialState = {
  step: 1,
  profile: {
    fname: "",
    lname: "",
    phone: "",
    address: "",
    url: "",
  },
  education: [
    { courseName: "", completionYear: "", college: "", percentage: "" },
  ],
  skills: [""],
  projects: [{ projectName: "", techStack: "", description: "" }],
  socialMedia: [""],
};

const resumeReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.SET_STEP:
      return { ...state, step: action.payload };

    case types.UPDATE_PROFILE:
      return {
        ...state,
        profile: {
          ...state.profile,
          [action.payload.field]: action.payload.value,
        },
      };

    // Education
    case types.ADD_EDUCATION:
      return {
        ...state,
        education: [
          ...state.education,
          { courseName: "", completionYear: "", college: "", percentage: "" },
        ],
      };

    case types.UPDATE_EDUCATION:
      return {
        ...state,
        education: state.education.map((item, idx) =>
          idx === action.payload.index
            ? { ...item, [action.payload.field]: action.payload.value }
            : item
        ),
      };

    case types.DELETE_EDUCATION:
      return {
        ...state,
        education: state.education.filter((_, idx) => idx !== action.payload),
      };

    // Skills
    case types.ADD_SKILL:
      return {
        ...state,
        skills: [...state.skills, ""],
      };

    case types.UPDATE_SKILL:
      return {
        ...state,
        skills: state.skills.map((skill, idx) =>
          idx === action.payload.index ? action.payload.value : skill
        ),
      };

    case types.DELETE_SKILL:
      return {
        ...state,
        skills: state.skills.filter((_, idx) => idx !== action.payload),
      };

    // Projects
    case types.ADD_PROJECT:
      return {
        ...state,
        projects: [
          ...state.projects,
          { projectName: "", techStack: "", description: "" },
        ],
      };

    case types.UPDATE_PROJECT:
      return {
        ...state,
        projects: state.projects.map((proj, idx) =>
          idx === action.payload.index
            ? { ...proj, [action.payload.field]: action.payload.value }
            : proj
        ),
      };

    case types.DELETE_PROJECT:
      return {
        ...state,
        projects: state.projects.filter((_, idx) => idx !== action.payload),
      };

    // Social Media
    case types.ADD_SOCIAL:
      return {
        ...state,
        socialMedia: [...state.socialMedia, ""],
      };

    case types.UPDATE_SOCIAL:
      return {
        ...state,
        socialMedia: state.socialMedia.map((link, idx) =>
          idx === action.payload.index ? action.payload.value : link
        ),
      };

    case types.DELETE_SOCIAL:
      return {
        ...state,
        socialMedia: state.socialMedia.filter((_, idx) => idx !== action.payload),
      };

    case types.LOAD_RESUME:
      return {
        ...state,
        ...action.payload,
        step: 6,
      };

    default:
      return state;
  }
};

export default resumeReducer;
