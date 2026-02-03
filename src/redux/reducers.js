import { combineReducers } from "redux";

const counterInitial = { count: 0 };

const counterReducer = (state = counterInitial, action) => {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };

    case "DECREMENT":
      return { count: state.count - 1 };

    default:
      return state;
  }
};


const userInitial = {
  loading: false,
  users: [],
  error: "",
};

const userReducer = (state = userInitial, action) => {
  switch (action.type) {
    case "FETCH_USERS_REQUEST":
      return { ...state, loading: true };

    case "FETCH_USERS_SUCCESS":
      return { loading: false, users: action.payload, error: "" };

    case "FETCH_USERS_FAIL":
      return { loading: false, users: [], error: action.payload };

    default:
      return state;
  }
};

export const rootReducer = combineReducers({
  counter: counterReducer,
  users: userReducer,
});
