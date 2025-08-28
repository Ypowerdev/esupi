import { ChangeEvent, useState } from "react";
import { useLocation, useParams } from "wouter";
import { useAppSelector } from "@/hooks/hooks";
import { selectEvents } from "@/features/calendar/calendarSlice";
import { InfoItem } from "@/shared/ui/InfoItem/InfoItem";
import { formatDateToDisplay } from "@/lib/utils";
import { StatusIcon } from "@/components/StatusIcon/StatusIcon";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDateOrDash } from "@/lib/utils";
import { ReportSection } from "@/components/ReportSection";
import { useLazyGetIntervieweeByIdQuery } from "@/features/interviewees/IntervieweesApi";

export default function IntervieweeCardPage() {
  const { id: intervieweeId } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const [fetchById, { data: person, isFetching, isError }] =
    useLazyGetIntervieweeByIdQuery();

  const [hrCommentEdit, setHrCommentEdit] = useState<string>("");
  const [sbCommentEdit, setSbCommentEdit] = useState<string>("");
  const [hrReportFile, setHrReportFile] = useState<File | null>(null);
  const [sbReportFile, setSbReportFile] = useState<File | null>(null);

  const resumeblob = person?.candidate.resumePath
    ? new Blob([person.candidate.resumePath], { type: "text/plain" })
    : null;
  const resumeUrl = resumeblob && URL.createObjectURL(resumeblob);

  const goBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      setLocation("/");
    }
  };

  const handleCommentChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    e.target.id === "hr"
      ? setHrCommentEdit(e.target.value)
      : setSbCommentEdit(e.target.value);
  };
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    e.target.id === "hrFile"
      ? setHrReportFile(e.target.files ? e.target.files[0] : null)
      : setSbReportFile(e.target.files ? e.target.files[0] : null);
  };

  const handleDeleteFile = (e: { target: { id: string } }) =>
    e.target.id === "hrDel" ? setHrReportFile(null) : setSbReportFile(null);

  return (
    <div className="h-full pr-4 pt-4 pb-10 w-full">
      <Card className="h-full p-4 w-full overflow-y-scroll custom-scrollbar">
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
              <h1 className="text-2xl font-bold">
                {person?.candidate.fullName}
              </h1>
              <div className="ml-0 mt-2">
                <StatusIcon status={person?.status} />
              </div>
            </div>

            <div className="flex gap-8 mb-6 text-lg">
              <div>
                Дата опроса:
                <span className="font-medium ml-2">
                  {person?.timeSlot
                    ? new Date(person.timeSlot.title).toLocaleDateString(
                        "ru-RU",
                        {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                        }
                      )
                    : "—"}
                </span>
              </div>
              <div>
                Время опроса:{" "}
                <span className="font-medium">
                  {person?.timeSlot.title || "—"}
                </span>
              </div>
            </div>

            <section className="mb-8">
              <h2 className="text-xl font-bold mb-3">
                Основные данные опрашиваемого:
              </h2>
              <InfoItem
                label="Дата рождения"
                // value={{formatDateOrDash(extendedProps.date)}}
              />
              <InfoItem label="Телефон" value={person?.candidate.phone} />
              <InfoItem label="Email" value={person?.candidate.email} />
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold mb-3">
                Дополнительные сведения:
              </h2>
              <InfoItem label="Департамент" value={person?.department.name} />
              <InfoItem label="Тип учреждения" value={"------"} />
              <InfoItem label="Отдел/управление" value={"-----"} />
              <InfoItem label="Должность" value={"------"} />

              <div className="my-8">
                <h2 className="text-xl font-bold mb-3">Связанные документы:</h2>
                <div className="flex gap-3 mt-2">
                  {person?.candidate && (
                    <a
                      // href={resumeLink}
                      rel="noopener"
                      className="underline text-blue-600 hover:text-blue-800 text-sm"
                    >
                      {person.candidate.resumeUrl}
                    </a>
                  )}
                  {person?.candidate.resumePath &&
                    person.candidate.resumeUrl && (
                      <a
                        href={person.candidate.resumeUrl}
                        download={person?.candidate.resumePath}
                        className="underline text-blue-600 hover:text-blue-800 text-sm"
                      >
                        {person?.candidate.resumePath}
                      </a>
                    )}
                </div>
                {!person?.candidate.resumeUrl &&
                  !person?.candidate.resumePath && (
                    <div className="text-gray-400 text-sm mt-1">Нет данных</div>
                  )}
              </div>
            </section>

            <ReportSection
              label="Отчёт от полиграфолога"
              comment={hrCommentEdit}
              onCommentChange={handleCommentChange}
              file={hrReportFile}
              onFileChange={handleFileChange}
              onFileDelete={() => setHrReportFile(null)}
              textareaId="polygraphologist"
              fileInputId="polygraphologistFile"
              deleteButtonId="polygraphologistDel"
              placeholder="Введите отчёт"
            />

            <section>
              <h2 className="text-xl font-bold mb-3">Комментарии:</h2>

              <ReportSection
                label="Отчёт от HR"
                comment={hrCommentEdit}
                onCommentChange={handleCommentChange}
                file={hrReportFile}
                onFileChange={handleFileChange}
                onFileDelete={() => setHrReportFile(null)}
                textareaId="hr"
                fileInputId="hrFile"
                deleteButtonId="hrDel"
                placeholder="Введите отчёт от HR"
              />

              <ReportSection
                label="Отчёт от СБ"
                comment={sbCommentEdit}
                onCommentChange={handleCommentChange}
                file={sbReportFile}
                onFileChange={handleFileChange}
                onFileDelete={() => setSbReportFile(null)}
                textareaId="sb"
                fileInputId="sbFile"
                deleteButtonId="sbDel"
                placeholder="Введите отчёт от СБ"
              />
            </section>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
