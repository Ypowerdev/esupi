import React, { useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { ru } from "react-day-picker/locale";

import { UseFormRegisterReturn } from "react-hook-form";

type DateInputProps = UseFormRegisterReturn & {
  value: string;
  onDateChange: (date: Date) => void;
};

const DateInput: React.FC<DateInputProps> = ({
  value,
  onDateChange,
  disabled,
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleDayClick = (day: Date | undefined) => {
    if (!day) return;

    onDateChange(day);
    setIsOpen(false);
  };

  const dateFromValue = value ? new Date(value) : new Date();

  return (
    <div className="relative">
      <input
        type="text"
        readOnly
        value={value ? value : ""}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={`w-full p-2 border rounded-md ${
          disabled ? "bg-gray-100 cursor-not-allowed" : "cursor-pointer"
        }`}
        placeholder="Выберите дату"
      />

      {isOpen && !disabled && (
        <div className="absolute z-[150] mt-1 bg-white border border-gray-200 rounded-md shadow-lg">
          <DayPicker
            mode="single"
            selected={dateFromValue}
            onSelect={handleDayClick}
            startMonth={new Date("1900")}
            endMonth={new Date()}
            onDayClick={() => setIsOpen(false)}
            locale={ru}
            captionLayout="dropdown"
            modifiersClassNames={{
              selected: "selected-day",
              today: "today-day",
            }}
          />
        </div>
      )}
    </div>
  );
};

export default DateInput;
