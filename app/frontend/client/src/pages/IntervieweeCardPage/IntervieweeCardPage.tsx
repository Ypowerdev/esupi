import { useLocation, useParams } from "wouter";
import { useAppSelector } from "@/hooks/hooks";
import { selectEvents } from "@/features/calendar/calendarSlice";
import { InfoItem } from "@/shared/ui/InfoItem/InfoItem";
import { StatusIcon } from "@/components/StatusIcon/StatusIcon";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDateOrDash } from "@/lib/utils";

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

  return (
    <div className="h-full pr-8 pt-6 w-full">
      <Card>
        <CardContent>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-3xl font-extrabold">
                Данные опрашиваемого
              </CardTitle>
            </div>
            <button
              onClick={goBack}
              className="px-4 py-2 rounded border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
              aria-label="Назад"
              type="button"
            >
              ← Назад
            </button>
          </CardHeader>
          <div className="h-full pr-8 pt-6 w-full pl-6">
            <div className="flex gap-8 mb-8">
              <h1 className="text-2xl font-bold">{title}</h1>
              <div className="ml-0 mt-2">
                <StatusIcon status={status} />
              </div>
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
                value={formatDateOrDash(extendedProps.date)}
              />
              <InfoItem label="Телефон" value={extendedProps.phone} />
              <InfoItem label="Email" value={email} />
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold mb-3">
                Дополнительные сведения:
              </h2>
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
        </CardContent>
      </Card>
    </div>
  );
}
