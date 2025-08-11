import calendarSlice from "@/features/calendar/calendarSlice";
import { configureStore } from "@reduxjs/toolkit";
import polygraphersSlice from "@/features/polygraphers/polygraphersSlice";
import hrSpecialistsSlice from "@/features/hrSpecialists/hrSpecialistsSlice";
import availableRecordsSlice from "@/features/availableRecords/availableRecords";

export const store = configureStore({
  reducer: {
    calendar: calendarSlice,
    polygraphers: polygraphersSlice,
    hrSpecialists: hrSpecialistsSlice,
    availableRecords: availableRecordsSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
