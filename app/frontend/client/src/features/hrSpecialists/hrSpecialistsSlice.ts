import { RootState } from "@/app/store";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface HrSpecialist {
  id: number;
  fullname: string;
  phone: string;
  email: string;
  department: {
    id: number,
    name: string
  }
  allowedSlots: Record<string, string[]>;
}

interface HrSpecialistsState {
  specialists: HrSpecialist[];
  searchTerm: string;
}

const initialState: HrSpecialistsState = {
  specialists: [
    // {
    //   id: 1,
    //   name: "Иванов Сергей Петрович",
    //   phone: "+7 (900) 101-10-10",
    //   email: "ivanov.hr@example.com",
    //   allowedSlots: {},
    // },
    // {
    //   id: 2,
    //   name: "Петров Алексей Иванович",
    //   phone: "+7 (900) 202-20-20",
    //   email: "petrov.hr@example.com",
    //   allowedSlots: {},
    // },
    // {
    //   id: 3,
    //   name: "Сидорова Анна Михайловна",
    //   phone: "+7 (900) 303-30-30",
    //   email: "sidorova.hr@example.com",
    //   allowedSlots: {},
    // },
    // {
    //   id: 4,
    //   name: "Кузнецова Мария Владимировна",
    //   phone: "+7 (900) 404-40-40",
    //   email: "kuznetsova.hr@example.com",
    //   allowedSlots: {
    //     "2025-08-06": ["16:00-20:00"],
    //   },
    // },
    // {
    //   id: 5,
    //   name: "Орлов Дмитрий Николаевич",
    //   phone: "+7 (900) 505-50-50",
    //   email: "orlov.hr@example.com",
    //   allowedSlots: {},
    // },
  ],
  searchTerm: "",
};

const hrSpecialistsSlice = createSlice({
  name: "hrSpecialists",
  initialState,
  reducers: {
    addHrSpecialist: (state, action: PayloadAction<HrSpecialist>) => {
      state.specialists.push(action.payload);
    },
    editHrSpecialist: (
      state,
      action: PayloadAction<{
        id: number;
        allowedSlots: Record<string, string[]>;
      }>
    ) => {
      const hr = state.specialists.find((hr) => hr.id === action.payload.id);
      if (hr) {
        hr.allowedSlots = action.payload.allowedSlots;
      }
    },
    deleteSlotHrSpecialist: (
      state,
      action: PayloadAction<{ id: number; date: string }>
    ) => {
      const hr = state.specialists.find((hr) => hr.id === action.payload.id);
      if (hr && hr.allowedSlots[action.payload.date]) {
        delete hr.allowedSlots[action.payload.date];
      }
    },
    deleteHrSpecialist: (state, action: PayloadAction<number>) => {
      state.specialists = state.specialists.filter(
        (hr) => hr.id !== action.payload
      );
    },
    addAllowedSlot: (
      state,
      action: PayloadAction<{ hrId: number; date: string; slot: string[] }>
    ) => {
      const hr = state.specialists.find((s) => s.id === action.payload.hrId);
      if (hr) {
        if (!hr.allowedSlots[action.payload.date]) {
          hr.allowedSlots[action.payload.date] = [];
        }

        action.payload.slot.forEach((s) => {
          if (!hr.allowedSlots[action.payload.date].includes(s)) {
            hr.allowedSlots[action.payload.date].push(s);
          }
        });
      }
    },
    setSearchTerm(state, action: PayloadAction<string>) {
      state.searchTerm = action.payload;
    },
  },
});

export const {
  addHrSpecialist,
  editHrSpecialist,
  deleteHrSpecialist,
  addAllowedSlot,
  setSearchTerm,
  deleteSlotHrSpecialist,
} = hrSpecialistsSlice.actions;

export const selectHrSpecialists = (state: RootState) =>
  state.hrSpecialists.specialists;
export const selectHrSearchTerm = (state: RootState) =>
  state.hrSpecialists.searchTerm;

export default hrSpecialistsSlice.reducer;
