import calendarSlice from "@/features/calendar/calendarSlice";
import { configureStore } from "@reduxjs/toolkit";
import polygraphersSlice from "@/features/polygraphers/polygraphersSlice";
import hrSpecialistsSlice from "@/features/hrSpecialists/hrSpecialistsSlice";
import availableRecordsSlice from "@/features/availableRecords/availableRecords";
import { departmentsApi } from "@/features/departments/departmentsApi";

export const store = configureStore({
  reducer: {
    calendar: calendarSlice,
    polygraphers: polygraphersSlice,
    hrSpecialists: hrSpecialistsSlice,
    availableRecords: availableRecordsSlice,
    [departmentsApi.reducerPath]: departmentsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(departmentsApi.middleware),
  
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
