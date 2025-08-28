import { RootState } from "@/app/store";
import { Polygrapher } from "@/shared/types/Polygrapher/Polygrapher";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface PolygraphersState {
  polygraphers: Polygrapher[];
  searchTerm: string;
}

const initialState: PolygraphersState = {
  polygraphers: [],
  searchTerm: "",
};

const polygraphersSlice = createSlice({
  name: "polygraphers",
  initialState,
  reducers: {
    addPolygrapher: (state, action: PayloadAction<Polygrapher>) => {
      state.polygraphers.push(action.payload);
    },
    deletePolygrapher: (state, action: PayloadAction<number>) => {
      state.polygraphers = state.polygraphers.filter(
        (p) => p.id !== action.payload
      );
    },
    setSearchTerm(state, action: PayloadAction<string>) {
      state.searchTerm = action.payload;
    },
  },
});

export const { addPolygrapher, deletePolygrapher, setSearchTerm } =
  polygraphersSlice.actions;

export const selectPolygraphers = (state: RootState) =>
  state.polygraphers.polygraphers;
export const selectSearchTerm = (state: RootState) =>
  state.polygraphers.searchTerm;

export default polygraphersSlice.reducer;
