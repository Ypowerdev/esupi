import { RootState } from "@/app/store";
import { CalendarEvent } from "@/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CalendarState {
  events: CalendarEvent[];
  currentEvent: CalendarEvent | null;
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
  currentEvent: {} as CalendarEvent,
};
console.log("state", initialState);
const calendarSlice = createSlice({
  name: "calendar",
  initialState,

  reducers: {
    addEvent: (state, action: PayloadAction<CalendarEvent>) => {
      console.log("Comparing item.id and payload:");
      state.events.forEach((item) => {
        console.log("item.id:", item.id, "payload:", action.payload);
      });
      state.events.push(action.payload);
    },
    editEvent: (state, action: PayloadAction<CalendarEvent>) => {
      const cleanId = action.payload.id.replace(/\D/g, "");

      state.events = state.events.map((event) =>
        event.id === cleanId
          ? {
              ...event,
              title: action.payload.title,
              start: action.payload.start,
              slotDuration: action.payload.slotDuration,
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
      console.log("payload", action.payload);
      state.currentEvent = action.payload;
    },
  },
});

export const selectEvents = (state: RootState) => state.calendar.events;
export const selectCurrentEvent = (state: RootState) =>
  state.calendar.currentEvent;

export const { addEvent, editEvent, deleteEvent, setCurrentEvent } =
  calendarSlice.actions;
export default calendarSlice.reducer;
