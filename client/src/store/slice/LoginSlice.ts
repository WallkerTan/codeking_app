import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type lginSlice = {
    show: boolean;
};
const initialState: lginSlice = { show: false };
export const showLGSL = createSlice({
    name: "loginSlice",
    initialState: initialState,
    reducers: {
        setLoginSlice: (state, action: PayloadAction<lginSlice>) => {
            state.show = action.payload.show;
        },
    },
});
export const { setLoginSlice } = showLGSL.actions;
export default showLGSL.reducer;
