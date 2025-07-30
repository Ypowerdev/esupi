import { useLocation, useParams } from "wouter";
import { useAppSelector } from "@/hooks/hooks";
import { selectEvents } from "@/features/calendar/calendarSlice";
import { InfoItem } from "@/shared/ui/InfoItem/InfoItem";
import { getFormattedDate } from "@/lib/utils";
import { FiCheckCircle } from "react-icons/fi";
import { MdErrorOutline, MdWarningAmber } from "react-icons/md";
import { Tooltip, TooltipTrigger } from "@radix-ui/react-tooltip";
import { TooltipContent } from "@/components/ui/tooltip";

export default function IntervieweeCardPage() {
  const { id: intervieweeId } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const {
    title,
    start,
    email,
    extendedProps,
    slotDuration,
    department,
    institutionType,
    division,
    position,
    status,
    resumeFile,
    resumeLink,
    hrComment,
    sbComment,
  } = useAppSelector(selectEvents)[Number(intervieweeId)];

  const resumeblob = resumeFile
    ? new Blob([resumeFile], { type: "text/plain" })
    : null;
  const resumeUrl = resumeblob && URL.createObjectURL(resumeblob);

  const goBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      setLocation("/");
    }
  };

  const renderStatusIcon = (status?: string) => {
    const currentStatus = status ?? "completed";

    let icon = null;
    let tooltipText = "";

    switch (currentStatus) {
      case "completed":
        icon = <FiCheckCircle className="h-6 w-6 text-green-600" />;
        tooltipText = "Отработано полностью";
        break;
      case "no-report":
        icon = <MdErrorOutline className="h-6 w-6 text-red-500" />;
        tooltipText = "Не подгружен отчет/не заполнена карточка тестируемого";
        break;
      case "no-decision":
        icon = <MdWarningAmber className="h-6 w-6 text-yellow-500" />;
        tooltipText = "Не стоит «решение руководства» (админа)";
        break;
    }

    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="flex items-center justify-center cursor-pointer">
            {icon}
          </div>
        </TooltipTrigger>
        <TooltipContent side="top" align="center">
          {tooltipText}
        </TooltipContent>
      </Tooltip>
    );
  };

  return (
    <div className="h-full pr-8 pt-6 w-full">
      <div className="flex gap-8 mb-8">
        <h1 className="text-2xl font-bold">{title}</h1>
        <div className="ml-0 mt-2">{renderStatusIcon(status)}</div>

        <button
          onClick={goBack}
          className="ml-auto px-4 py-2 rounded border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
          aria-label="Назад"
          type="button"
        >
          ← Назад
        </button>
      </div>

      <div className="flex gap-8 mb-6 text-lg">
        <div>
          Дата опроса:
          <span className="font-medium ml-2">
            {start
              ? new Date(start).toLocaleDateString("ru-RU", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                })
              : "—"}
          </span>
        </div>
        <div>
          Время опроса:{" "}
          <span className="font-medium">{slotDuration || "—"}</span>
        </div>
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-bold mb-3">
          Основные данные опрашиваемого:
        </h2>
        <InfoItem
          label="Дата рождения"
          value={new Date(extendedProps.date).toLocaleDateString("ru-RU", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          })}
        />
        <InfoItem label="Телефон" value={extendedProps.phone} />
        <InfoItem label="Email" value={email} />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold mb-3">Дополнительные сведения:</h2>
        <InfoItem label="Департамент" value={department} />
        <InfoItem label="Тип учреждения" value={institutionType} />
        <InfoItem label="Отдел/управление" value={division} />
        <InfoItem label="Должность" value={position} />

        <div className="my-8">
          <h2 className="text-xl font-bold mb-3">Связанные документы:</h2>
          <div className="flex gap-3 mt-2">
            {resumeLink && (
              <a
                href={resumeLink}
                rel="noopener"
                className="underline text-blue-600 hover:text-blue-800 text-sm"
              >
                {resumeLink}
              </a>
            )}
            {resumeFile && resumeUrl && (
              <a
                href={resumeUrl}
                download={resumeFile.name}
                className="underline text-blue-600 hover:text-blue-800 text-sm"
              >
                {resumeFile.name}
              </a>
            )}
          </div>
          {!resumeLink && !resumeFile && (
            <div className="text-gray-400 text-sm mt-1">Нет данных</div>
          )}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold mb-3">Комментарии:</h2>
        <InfoItem label="Комментарий от HR" value={hrComment} />
        <InfoItem label="Комментарий от СБ" value={sbComment} />
      </section>
    </div>
  );
}
