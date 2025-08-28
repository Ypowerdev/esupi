import calendarSlice from "@/features/calendar/calendarSlice";
import { configureStore } from "@reduxjs/toolkit";
import polygraphersSlice from "@/features/polygraphers/polygraphersSlice";
import hrSpecialistsSlice from "@/features/hrSpecialists/hrSpecialistsSlice";
import availableRecordsSlice from "@/features/availableRecords/availableRecords";
import { departmentsApi } from "@/features/departments/departmentsApi";
import { intervieweesApi } from "@/features/interviewees/IntervieweesApi";
import { examinationTypesApi } from "@/features/examinationTypes/examinationTypesApi";
import { polygraphersApi } from "@/features/polygraphers/polygraphersApi";
import { hrSpecialistsApi } from "@/features/hrSpecialists/hrSpecialistsApi";
import { timeSlotsApi } from "@/features/timeSlots/timeSlots";

export const store = configureStore({
  reducer: {
    calendar: calendarSlice,
    polygraphers: polygraphersSlice,
    hrSpecialists: hrSpecialistsSlice,
    availableRecords: availableRecordsSlice,
    [departmentsApi.reducerPath]: departmentsApi.reducer,
    [intervieweesApi.reducerPath]: intervieweesApi.reducer,
    [examinationTypesApi.reducerPath]: examinationTypesApi.reducer,
    [polygraphersApi.reducerPath]: polygraphersApi.reducer,
    [hrSpecialistsApi.reducerPath]:hrSpecialistsApi.reducer,
    [timeSlotsApi.reducerPath]:timeSlotsApi.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    })
      .concat(departmentsApi.middleware)
      .concat(intervieweesApi.middleware)
      .concat(examinationTypesApi.middleware)
      .concat(polygraphersApi.middleware)
      .concat(hrSpecialistsApi.middleware)
      .concat(timeSlotsApi.middleware)
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
