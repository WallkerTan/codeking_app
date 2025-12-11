import { combineReducers } from "@reduxjs/toolkit";
import showLGSL from "./LoginSlice";

const rootReducer = combineReducers({
    showLGSL: showLGSL,
});
export default rootReducer;
