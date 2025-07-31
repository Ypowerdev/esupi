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
    //   id: "1",
    //   title: "Иванов Алексей",
    //   slotDuration: "09:00-13:00",
    //   start: new Date("2025-07-02T09:00:00"),
    // },
    // {
    //   id: "2",
    //   title: "Петрова Мария",
    //   slotDuration: "12:00-16:00",
    //   start: new Date("2025-07-02T12:00:00"),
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
      console.log(action.payload, state.events);
      state.events = state.events.filter((item) => {
        console.log(action.payload, "i", item.id);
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
