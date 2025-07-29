import calendarSlice from "@/features/calendar/calendarSlice";
import { configureStore } from "@reduxjs/toolkit";
import polygraphersSlice from "@/features/polygraphers/polygraphersSlice";

export const store = configureStore({
  reducer: {
    calendar: calendarSlice,
    polygraphers: polygraphersSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
