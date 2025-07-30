import { memo } from "react";

/**
 * Компонент InfoItem
 *
 * Показывает подпись (label) и соответствующее значение (value) в строку.
 * Если значение не передано, отображает "Нет данных".
 *
 * @param label Название/подпись поля.
 * @param value Значение поля (string, number или null/undefined).
 * 
 * Обернут в React.memo для предотвращения лишних перерендеров при одинаковых пропсах.
 */

interface InfoItemProps {
  /** Название/подпись поля, например "Email" */
  label: string;
  /** Значение поля, например "test@example.com". Если не указано — покажет "Нет данных" */
  value?: string | number | null;
}

export const InfoItem = memo<InfoItemProps>(({ label, value }) => (
  <div className="flex mb-2">
    <span className="w-44 text-gray-500">{label}:</span>
    <span className="font-medium">{value || "Нет данных"}</span>
  </div>
));
