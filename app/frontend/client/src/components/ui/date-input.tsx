import React, { useState } from "react";
import { DayPicker, getDefaultClassNames } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { ru } from "react-day-picker/locale";

import { UseFormRegisterReturn } from "react-hook-form";

type DateInputProps = UseFormRegisterReturn & {
  value: string;
  onDateChange: (date: Date) => void;
  hasError?: boolean;
};

const DateInput: React.FC<DateInputProps> = ({
  value,
  onDateChange,
  disabled,
  hasError = false,
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const defaultClassNames = getDefaultClassNames();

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
        className={`w-full p-2 border rounded-md outline-none ${
          disabled ? "bg-gray-100 cursor-not-allowed" : "cursor-pointer"
        } ${hasError ? "border-red-500" : "border"}`}
        placeholder="Выберите дату"
      />

      {isOpen && !disabled && (
        <div className="absolute z-[150] mt-1 bg-white border rounded-md shadow-lg">
          <DayPicker
            mode="single"
            classNames={{
              chevron: `${defaultClassNames.chevron} fill-green-700`,
              month_caption: `${defaultClassNames.month_caption} pl-4 text-base font-medium`,
              dropdown: `${defaultClassNames.dropdown} pl-1 pr-1 custom-scrollbar`,
            }}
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
