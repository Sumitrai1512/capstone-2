import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UIState, ButtonStatus } from '@/types';

const initialState: UIState = {
  buttonStatus: 'loginSignup',
  serverError: '',
  suggestions: [],
  errorMessage: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setButtonStatus: (state, action: PayloadAction<ButtonStatus>) => {
      state.buttonStatus = action.payload;
    },
    setServerError: (state, action: PayloadAction<string>) => {
      state.serverError = action.payload;
    },
    setSuggestions: (state, action: PayloadAction<string[]>) => {
      state.suggestions = action.payload;
    },
    setErrorMessage: (state, action: PayloadAction<string | null>) => {
      state.errorMessage = action.payload;
    },
    clearSuggestions: (state) => {
      state.suggestions = [];
    },
    clearErrors: (state) => {
      state.serverError = '';
      state.errorMessage = null;
    },
  },
});

export const {
  setButtonStatus,
  setServerError,
  setSuggestions,
  setErrorMessage,
  clearSuggestions,
  clearErrors,
} = uiSlice.actions;

export default uiSlice.reducer;
