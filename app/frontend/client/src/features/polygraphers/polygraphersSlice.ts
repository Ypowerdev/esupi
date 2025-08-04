import { RootState } from "@/app/store";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ScheduleItem {
  day: string;
  maxClients: number;
}

export interface Polygrapher {
  id: number;
  name: string;
  phone: string;
  email: string;
  schedule: ScheduleItem[];
}

interface PolygraphersState {
  polygraphers: Polygrapher[];
  searchTerm: string;
}

const initialState: PolygraphersState = {
  polygraphers: [
    {
      id: 1,
      name: "Иванов Сергей Петрович",
      phone: "+7 (900) 111-11-11",
      email: "ivanov@example.com",
      schedule: [
        { day: "Понедельник", maxClients: 2 },
        { day: "Вторник", maxClients: 2 },
        { day: "Среда", maxClients: 2 },
        { day: "Четверг", maxClients: 1 },
        { day: "Пятница", maxClients: 1 },
      ],
    },
    {
      id: 2,
      name: "Петров Алексей Иванович",
      phone: "+7 (900) 222-22-22",
      email: "petrov@example.com",
      schedule: [
        { day: "Понедельник", maxClients: 2 },
        { day: "Вторник", maxClients: 2 },
        { day: "Среда", maxClients: 2 },
        { day: "Четверг", maxClients: 1 },
        { day: "Пятница", maxClients: 1 },
      ],
    },
    {
      id: 3,
      name: "Сидорова Анна Михайловна",
      phone: "+7 (900) 333-33-33",
      email: "sidorova@example.com",
      schedule: [
        { day: "Понедельник", maxClients: 2 },
        { day: "Вторник", maxClients: 2 },
        { day: "Среда", maxClients: 2 },
        { day: "Четверг", maxClients: 1 },
        { day: "Пятница", maxClients: 1 },
      ],
    },
    {
      id: 4,
      name: "Кузнецов Павел Викторович",
      phone: "+7 (900) 444-44-44",
      email: "kuznetsov@example.com",
      schedule: [
        { day: "Понедельник", maxClients: 2 },
        { day: "Вторник", maxClients: 2 },
        { day: "Среда", maxClients: 2 },
        { day: "Четверг", maxClients: 1 },
        { day: "Пятница", maxClients: 1 },
      ],
    },
    {
      id: 5,
      name: "Васильева Елена Сергеевна",
      phone: "+7 (900) 555-55-55",
      email: "vasilieva@example.com",
      schedule: [
        { day: "Понедельник", maxClients: 2 },
        { day: "Вторник", maxClients: 2 },
        { day: "Среда", maxClients: 2 },
        { day: "Четверг", maxClients: 1 },
        { day: "Пятница", maxClients: 1 },
      ],
    },
    {
      id: 6,
      name: "Орлов Дмитрий Николаевич",
      phone: "+7 (900) 666-66-66",
      email: "orlov@example.com",
      schedule: [
        { day: "Понедельник", maxClients: 2 },
        { day: "Вторник", maxClients: 2 },
        { day: "Среда", maxClients: 2 },
        { day: "Четверг", maxClients: 1 },
        { day: "Пятница", maxClients: 1 },
      ],
    },
    {
      id: 7,
      name: "Федорова Мария Андреевна",
      phone: "+7 (900) 777-77-77",
      email: "fedorova@example.com",
      schedule: [
        { day: "Понедельник", maxClients: 2 },
        { day: "Вторник", maxClients: 2 },
        { day: "Среда", maxClients: 2 },
        { day: "Четверг", maxClients: 1 },
        { day: "Пятница", maxClients: 1 },
      ],
    },
    {
      id: 8,
      name: "Никитин Артем Олегович",
      phone: "+7 (900) 888-88-88",
      email: "nikitin@example.com",
      schedule: [
        { day: "Понедельник", maxClients: 2 },
        { day: "Вторник", maxClients: 2 },
        { day: "Среда", maxClients: 2 },
        { day: "Четверг", maxClients: 1 },
        { day: "Пятница", maxClients: 1 },
      ],
    },
    {
      id: 9,
      name: "Морозова Дарья Александровна",
      phone: "+7 (900) 999-99-99",
      email: "morozova@example.com",
      schedule: [
        { day: "Понедельник", maxClients: 2 },
        { day: "Вторник", maxClients: 2 },
        { day: "Среда", maxClients: 2 },
        { day: "Четверг", maxClients: 1 },
        { day: "Пятница", maxClients: 1 },
      ],
    },
    {
      id: 10,
      name: "Смирнов Константин Евгеньевич",
      phone: "+7 (900) 000-00-00",
      email: "smirnov@example.com",
      schedule: [
        { day: "Понедельник", maxClients: 2 },
        { day: "Вторник", maxClients: 2 },
        { day: "Среда", maxClients: 2 },
        { day: "Четверг", maxClients: 1 },
        { day: "Пятница", maxClients: 1 },
      ],
    },
  ],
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
