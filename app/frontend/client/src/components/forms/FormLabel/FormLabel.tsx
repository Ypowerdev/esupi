import { LabelProps } from "@/shared/types/Form/Form";

/**
 * Компонент метки для формы.
 *
 * Отображает текст метки с возможностью указать обязательность поля
 * и ошибки валидации.
 *
 * @param {object} props - Свойства компонента.
 * @param {boolean} [props.isRequired=false] - Показывать ли символ "*", указывающий, что поле обязательно.
 * @param {boolean | undefined} [props.isError] - Есть ли ошибка в поле (подсветка символа "*" красным).
 * @param {React.ReactNode} props.children - Дочерние элементы, обычно текст метки.
 *
 * @returns JSX элемент метки.
 */

export const FormLabel = ({
  isRequired = false,
  isError = undefined,
  children,
}: LabelProps) => {
  return (
    <label className="text-gray-700 mb-1">
      {children}
      {isRequired && (
        <span
          className={`pl-[5px] ${isError ? "text-red-500" : "text-gray-700"}`}
        >
          *
        </span>
      )}
    </label>
  );
};
