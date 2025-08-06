import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    currentStep: 1,
}

const formSlice = createSlice({
    name: "form",
    initialState,
    reducers: {
        nextStep: (state) => {
            if (state.currentStep < 6) {
                state.currentStep += 1;
            }
        },
        prevStep: (state) => {
            if (state.currentStep > 1) {
                state.currentStep -= 1;
            }
        },
        finishForm: (state) => {
            state.finished = true;
        },
    }
})


export const { nextStep, prevStep, finishForm } = formSlice.actions;

export const selectCurrentStep = (state) => state.form.currentStep;
export const selectIsFinished = (state) => state.form.finished;

export default formSlice.reducer;