import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    fields: {
        lastName: '',
        firstName: '',
        middleName: '',
        email: '',
        phone: '',
        birthDate: '',
        city: '',
        educationLevel: '',
        university: '',
        faculty: '',
        educationPeriod: '',
        company: '',
        position: '',
        workPeriod: '',
        responsibility: '',
        skills: '',
        languages: '',
        relocationReady: false,
        comment: ''
    },
    errors: {}
};

const validationSlice = createSlice({
  name: 'validation',
  initialState,
  reducers: {
    updateField: (state, action) => {
      const { field, value } = action.payload;
      state.fields[field] = value;
      state.errors[field] = '';
    },
    validateStep: (state, action) => {
      const { step } = action.payload;
      const errors = {};

      if (step === 1) {
        if (!state.fields.lastName) errors.lastName = 'Фамилия обязательна';
        if (state.fields.lastName && !/^[А-Яа-яЁёA-Za-z\s\-]+$/.test(state.fields.lastName)) errors.lastName = 'Фамилия должна содержать только буквы';
        if (!state.fields.firstName) errors.firstName = 'Имя обязательно';
        if (state.fields.firstName && !/^[А-Яа-яЁёA-Za-z\s\-]+$/.test(state.fields.firstName)) errors.firstName = 'Имя должно содержать только буквы';
        if (!state.fields.email) errors.email = 'Email обязателен';
        if (state.fields.email && !/\S+@\S+\.\S+/.test(state.fields.email)) errors.email = 'Неверный формат email';
        if (state.fields.phone && !/^\+?\d{10,15}$/.test(state.fields.phone)) errors.phone = 'Неверный формат телефона';
        if (!state.fields.phone) errors.phone = 'Телефон обязателен';
        if (!state.fields.birthDate) {
            errors.birthDate = 'Дата рождения обязательна';
        } else {
            const year = new Date(state.fields.birthDate).getFullYear();
            if (year < 1950 || year > 2015) {
                errors.birthDate = 'Год должен быть от 1950 до 2015';
            }
        }
        if (!state.fields.city) errors.city = 'Город обязателен';
        if (state.fields.city && !/^[А-Яа-яЁёA-Za-z\s\-]+$/.test(state.fields.city)) errors.city = 'Город должен содержать только буквы';
      }

      if (step === 2) {
        if (!state.fields.educationLevel) errors.educationLevel = 'Образование обязательно';
        if (!state.fields.university) errors.university = 'Укажите ВУЗ';
        if (!state.fields.faculty) errors.faculty = 'Укажите факультет';
        if (!state.fields.educationPeriod) errors.educationPeriod = 'Период обучения обязателен';
        if (state.fields.educationPeriod) {
            const periodRegex = /^\d{4}-\d{4}$/;

            if (!periodRegex.test(state.fields.educationPeriod)) {
                errors.educationPeriod = 'Неверный формат периода обучения (например, 2015-2019)';
            } else {
                const [start, end] = state.fields.educationPeriod.split('-').map(Number);

                if (start >= end) {
                    errors.educationPeriod = 'Начальный год должен быть меньше конечного';
                } else if (end - start > 5) {
                    errors.educationPeriod = 'Период обучения не должен превышать 5 лет';
                }
            }
        }

      }

      if (step === 3) {
        if (!state.fields.company) errors.company = 'Компания обязательна';
        if (!state.fields.position) errors.position = 'Должность обязательна';
        if (!state.fields.workPeriod) errors.workPeriod = 'Период работы обязателен';
        if (state.fields.workPeriod) {
            const periodRegex = /^\d{4}-\d{4}$/;

            if (!periodRegex.test(state.fields.workPeriod)) {
                errors.workPeriod = 'Неверный формат периода работы (например, 2015-2019)';
            } else {
                const [start, end] = state.fields.workPeriod.split('-').map(Number);

                if (start >= end) {
                    errors.workPeriod = 'Начальный год должен быть меньше конечного';
                } else if (end - start > 5) {
                    errors.workPeriod = 'Период работы не должен превышать 5 лет';
                }
            }
        }
      }

      if (step === 4) {
        if (!state.fields.skills) errors.skills = 'Укажите навыки';
      }

      state.errors = errors;
    },
  },
});

export const { updateField, validateStep } = validationSlice.actions;


export const selectFields = (state) => state.validation.fields;
export const selectErrors = (state) => state.validation.errors;


export default validationSlice.reducer;
