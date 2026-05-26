import { legacy_createStore as createStore } from "redux";

const initialState = { count: 0 };

const reducer = (state = initialState, action) => {
  if (action.type === "BOTH") {
    return { ...state, count: state.count + action.payload };
  }

  if (action.type === "RESET") {
    return initialState;
  }

  if(action.type === "BYVALUE") {
    return { ...state, count: state.count + action.payload };
  }

  return state;
};

const store = createStore(reducer);
export default store;
