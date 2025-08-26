import { RootState } from "@/app/store";
import { CalendarEvent } from "@/shared/types/Calendar/Calendar";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CalendarState {
  events: CalendarEvent[];
  currentEvent: CalendarEvent;
  searchTerm: string;
}

const initialState: CalendarState = {
  events: [
    // {
    //   id: "0",
    //   title: "Иванов Иван Иванович",
    //   start: new Date("2025-08-05T09:00:00"),
    //   end: new Date("2025-08-05T13:00:00"),
    //   slotDuration: "09:00-13:00",
    //   specialistName: "Акимова Мария Петровна",
    //   poligrafologistName: "Иванов Сергей Петрович",
    //   specialistId: 2,
    //   extendedProps: {
    //     date: "2025-08-05",
    //     phone: "+7 (900) 123-45-67",
    //   },
    // },
    // {
    //   id: "1",
    //   title: "Петров Петр Петрович",
    //   start: new Date("2025-08-06T10:00:00"),
    //   end: new Date("2025-08-06T14:00:00"),
    //   slotDuration: "10:00-14:00",
    //   specialistName: "Акимова Мария Петровна",
    //   poligrafologistName: "Петров Алексей Иванович",
    //   specialistId: 2,
    //   extendedProps: {
    //     date: "2025-08-06",
    //     phone: "+7 (900) 765-43-21",
    //   },
    // },
    // {
    //   id: "2",
    //   title: "Сидоров Сидор Сидорович",
    //   start: new Date("2025-08-08T09:00:00"),
    //   end: new Date("2025-08-08T13:00:00"),
    //   slotDuration: "09:00-13:00",
    //   specialistName: "Акимова Мария Петровна",
    //   poligrafologistName: "Сидорова Анна Михайловна",
    //   specialistId: 2,
    //   extendedProps: {
    //     date: "2025-08-08",
    //     phone: "+7 (900) 222-11-33",
    //   },
    // },
    // {
    //   id: "3",
    //   title: "Алексеев Алексей Алексеевич",
    //   start: new Date("2025-08-12T10:00:00"),
    //   end: new Date("2025-08-12T14:00:00"),
    //   slotDuration: "10:00-14:00",
    //   specialistName: "Акимова Мария Петровна",
    //   poligrafologistName: "Васильева Елена Сергеевна",
    //   specialistId: 2,
    //   extendedProps: {
    //     date: "2025-08-12",
    //     phone: "+7 (900) 333-44-55",
    //   },
    // },
    // {
    //   id: "4",
    //   title: "Романов Роман Романович",
    //   start: new Date("2025-08-14T09:00:00"),
    //   end: new Date("2025-08-14T13:00:00"),
    //   slotDuration: "09:00-13:00",
    //   specialistName: "Акимова Мария Петровна",
    //   poligrafologistName: "Смирнов Константин Евгеньевич",
    //   specialistId: 2,
    //   extendedProps: {
    //     date: "2025-08-14",
    //     phone: "+7 (900) 555-66-77",
    //   },
    // },
    // {
    //   id: "5",
    //   title: "Кузнецов Константин Константинович",
    //   start: new Date("2025-08-18T10:00:00"),
    //   end: new Date("2025-08-18T14:00:00"),
    //   slotDuration: "10:00-14:00",
    //   specialistName: "Кузнецова Мария Владимировна",
    //   poligrafologistName: "Никитин Артем Олегович",
    //   specialistId: 3,
    //   extendedProps: {
    //     date: "2025-08-18",
    //     phone: "+7 (900) 777-88-99",
    //   },
    // },
    // {
    //   id: "6",
    //   title: "Попов Павел Павлович",
    //   start: new Date("2025-08-21T09:00:00"),
    //   end: new Date("2025-08-21T13:00:00"),
    //   slotDuration: "09:00-13:00",
    //   specialistName: "Сидорова Анна Михайловна",
    //   poligrafologistName: "Морозова Дарья Александровна",
    //   specialistId: 4,
    //   extendedProps: {
    //     date: "2025-08-21",
    //     phone: "+7 (900) 888-99-00",
    //   },
    // },
    // {
    //   id: "7",
    //   title: "Орлов Олег Олегович",
    //   start: new Date("2025-08-27T10:00:00"),
    //   end: new Date("2025-08-27T14:00:00"),
    //   slotDuration: "10:00-14:00",
    //   specialistName: "Петров Алексей Иванович",
    //   poligrafologistName: "Смирнов Константин Евгеньевич",
    //   specialistId: 1,
    //   extendedProps: {
    //     date: "2025-08-27",
    //     phone: "+7 (900) 101-20-30",
    //   },
    // },
  ],

  searchTerm: "",
  currentEvent: {} as CalendarEvent,
};

const calendarSlice = createSlice({
  name: "calendar",
  initialState,

  reducers: {
    addEvent: (state, action: PayloadAction<CalendarEvent>) => {
      state.events.push(action.payload);
    },
    editEvent: (state, action: PayloadAction<CalendarEvent>) => {
      state.events = state.events.map((event) =>
        String(event.id) === String(action.payload.id)
          ? {
              ...event,
              title: action.payload.title,
              slotDuration: action.payload.slotDuration,
              start: action.payload.start,
              end: action.payload.end,
              extendedProps: {
                ...event.extendedProps,
                ...action.payload.extendedProps,
              },
              status: action.payload.status || event.status,
            }
          : event
      );
    },
    deleteEvent: (state, action: PayloadAction<string>) => {
      state.events = state.events.filter((item) => {
        return item.id !== action.payload;
      });
    },
    setCurrentEvent: (state, action: PayloadAction<CalendarEvent>) => {
      state.currentEvent = action.payload;
    },
    setSearchTerm(state, action: PayloadAction<string>) {
      state.searchTerm = action.payload;
    },
  },
});

export const selectEvents = (state: RootState) => state.calendar.events;
export const selectCurrentEvent = (state: RootState) =>
  state.calendar.currentEvent;
export const selectSearchTerm = (state: RootState) => state.calendar.searchTerm;

export const {
  addEvent,
  editEvent,
  deleteEvent,
  setCurrentEvent,
  setSearchTerm,
} = calendarSlice.actions;
export default calendarSlice.reducer;
