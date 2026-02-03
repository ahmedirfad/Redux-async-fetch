import axios from "axios";

export const increment = () => ({
  type: "INCREMENT",
});

export const decrement = () => ({
  type: "DECREMENT",
});

export const fetchUsers = () => {
  return async (dispatch) => {
    dispatch({ type: "FETCH_USERS_REQUEST" });

    try {
      const res = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );

      dispatch({
        type: "FETCH_USERS_SUCCESS",
        payload: res.data,
      });
    } catch (err) {
      dispatch({
        type: "FETCH_USERS_FAIL",
        payload: err.message,
      });
    }
  };
};
