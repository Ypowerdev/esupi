import calendarSlice from "@/features/calendar/calendarSlice";
import { configureStore } from "@reduxjs/toolkit";
import polygraphersSlice from "@/features/polygraphers/polygraphersSlice";
import hrSpecialistsSlice from "@/features/hrSpecialists/hrSpecialistsSlice";
import availableRecordsSlice from "@/features/availableRecords/availableRecords";
import { departmentsApi } from "@/features/departments/departmentsApi";
import { intervieweesApi } from "@/features/interviewees/IntervieweesApi";

export const store = configureStore({
  reducer: {
    calendar: calendarSlice,
    polygraphers: polygraphersSlice,
    hrSpecialists: hrSpecialistsSlice,
    availableRecords: availableRecordsSlice,
    [departmentsApi.reducerPath]: departmentsApi.reducer,
    [intervieweesApi.reducerPath]: intervieweesApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    })
      .concat(departmentsApi.middleware)
      .concat(intervieweesApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
