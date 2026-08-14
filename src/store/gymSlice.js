import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  bmi: {
    weight: 70, // kg
    height: 175, // cm
    age: 25,
    gender: 'male',
    result: null,
    category: '',
  },
  activeScheduleDay: 'Monday',
  activePlan: 'monthly',
  joinModalOpen: false,
  joinPlanSelected: 'monthly',
  contactForm: {
    name: '',
    email: '',
    phone: '',
    message: '',
    loading: false,
    submitted: false,
  }
};

const gymSlice = createSlice({
  name: 'gym',
  initialState,
  reducers: {
    setBMIInput: (state, action) => {
      const { field, value } = action.payload;
      state.bmi[field] = value;
    },
    calculateBMI: (state) => {
      const { weight, height } = state.bmi;
      if (weight && height) {
        const heightInMeters = height / 100;
        const bmiVal = (weight / (heightInMeters * heightInMeters)).toFixed(1);
        state.bmi.result = parseFloat(bmiVal);
        
        let cat = '';
        if (bmiVal < 18.5) cat = 'Underweight';
        else if (bmiVal >= 18.5 && bmiVal < 24.9) cat = 'Healthy Weight';
        else if (bmiVal >= 25 && bmiVal < 29.9) cat = 'Overweight';
        else cat = 'Obese';
        
        state.bmi.category = cat;
      }
    },
    resetBMI: (state) => {
      state.bmi = {
        weight: 70,
        height: 175,
        age: 25,
        gender: 'male',
        result: null,
        category: '',
      };
    },
    setScheduleDay: (state, action) => {
      state.activeScheduleDay = action.payload;
    },
    setActivePlan: (state, action) => {
      state.activePlan = action.payload;
    },
    setJoinModalOpen: (state, action) => {
      state.joinModalOpen = action.payload.open;
      if (action.payload.plan) {
        state.joinPlanSelected = action.payload.plan;
      }
    },
    updateContactField: (state, action) => {
      const { field, value } = action.payload;
      state.contactForm[field] = value;
    },
    submitContactStart: (state) => {
      state.contactForm.loading = true;
    },
    submitContactSuccess: (state) => {
      state.contactForm.loading = false;
      state.contactForm.submitted = true;
    },
    resetContactForm: (state) => {
      state.contactForm = {
        name: '',
        email: '',
        phone: '',
        message: '',
        loading: false,
        submitted: false,
      };
    }
  }
});

export const {
  setBMIInput,
  calculateBMI,
  resetBMI,
  setScheduleDay,
  setActivePlan,
  setJoinModalOpen,
  updateContactField,
  submitContactStart,
  submitContactSuccess,
  resetContactForm
} = gymSlice.actions;

export default gymSlice.reducer;
