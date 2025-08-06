import { configureStore } from "@reduxjs/toolkit";
import formSlice from "./slices/formSlice.js";
import validationSlice from "./slices/validationSlice.js";

const store = configureStore({
        reducer: {
            form: formSlice,
            validation: validationSlice
        }
})

export default store;