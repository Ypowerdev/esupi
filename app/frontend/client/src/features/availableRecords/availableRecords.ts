import { RootState } from "@/app/store";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type AvailableRecord = {
  userId?: number;
  departmentId?: number;
  weeklyLimit: number;
};

interface AvailableRecordsState {
  records: AvailableRecord[];
}

const initialState: AvailableRecordsState = {
  records: [
    { userId: 2, weeklyLimit: 3 },
    { departmentId: 3, weeklyLimit: 2 },
  ],
};

export const availableRecordsSlice = createSlice({
  name: "availableRecords",
  initialState,
  reducers: {
    setRecords(state, action: PayloadAction<AvailableRecord[]>) {
      state.records = action.payload;
    },
  },
});

export const selectWeeklyLimit = (
  state: { availableRecords: AvailableRecordsState },
  userId: number,
  departmentId: number
): number | null => {
  const byUser = state.availableRecords.records.find(
    (r) => r.userId === userId
  );
  if (byUser) return byUser.weeklyLimit;

  const byDept = state.availableRecords.records.find(
    (r) => r.departmentId === departmentId
  );
  return byDept ? byDept.weeklyLimit : null;
};

export default availableRecordsSlice.reducer;
