import { ChangeEvent, useState } from "react";
import { useLocation, useParams } from "wouter";
import { InfoItem } from "@/shared/ui/InfoItem/InfoItem";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ReportSection } from "@/components/ReportSection";
import { useGetIntervieweeByIdQuery } from "@/features/interviewees/IntervieweesApi";
import { StatusIcon } from "@/components/StatusIcon/StatusIcon";
import { formatDateToDisplay } from "@/lib/utils";
import clsx from "clsx";

export default function IntervieweeCardPage() {
  const { id: intervieweeId } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { data: person } = useGetIntervieweeByIdQuery(intervieweeId);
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
  const Block = ({
    title,
    className,
    children,
  }: {
    title?: string;
    className?: string;
    children: React.ReactNode;
  }) => (
    <div
      className={clsx(
        "rounded-xl border border-[#12511966] bg-[#1251191a] p-5",
        "shadow-md hover:shadow-lg transition-transform transition-shadow duration-200 ease-out",
        "hover:-translate-y-0.5",
        className
      )}
    >
      {title && <h2 className="text-lg font-semibold mb-3">{title}</h2>}
      {children}
    </div>
  );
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
              <Block className="flex-1">
                <div>
                  Дата опроса:
                  <span className="font-medium ml-2">
                    {formatDateToDisplay(person?.examinationDate) ?? "—"}
                  </span>
                </div>
              </Block>
              <Block className="flex-1">
                <div>
                  Время опроса:
                  <span className="font-medium ml-2">
                    {person?.timeSlot.title || "—"}
                  </span>
                </div>
              </Block>
            </div>

            <Block title="Основные данные опрашиваемого:" className="mb-6">
              <InfoItem
                label="Дата рождения"
                value={formatDateToDisplay(person?.candidate.birthDate)}
              />
              <InfoItem label="Телефон" value={person?.candidate.phone} />
              <InfoItem label="Email" value={person?.candidate.email} />
            </Block>

            <Block title="Дополнительные сведения:" className="mb-6">
              <InfoItem label="Тип записи" value={person?.type.title} />
              <InfoItem
                label="Комментарий"
                value={person?.comment ?? "Нет данных"}
              />

              {person?.type?.id !== 3 && (
                <div className="mt-4">
                  <InfoItem
                    label="Департамент"
                    value={person?.department?.name}
                  />
                  <InfoItem
                    label="Тип учреждения"
                    value={person?.subDepartment?.name ?? "Нет данных"}
                  />
                  <InfoItem
                    label="Отдел/управление"
                    value={person?.division ?? "Нет данных"}
                  />
                  <InfoItem
                    label="Должность"
                    value={person?.position ?? "Нет данных"}
                  />
                </div>
              )}
              {person?.type?.id === 3 && (
                <div className="grid gap-4 md:grid-cols-2 mt-2">
                  <Block title="Откуда" className="mb-0">
                    <InfoItem
                      label="Департамент"
                      value={person?.department?.name}
                    />
                    <InfoItem
                      label="Тип учреждения"
                      value={person?.subDepartment?.name ?? "Нет данных"}
                    />
                    <InfoItem
                      label="Отдел/управление"
                      value={person?.division ?? "Нет данных"}
                    />
                    <InfoItem
                      label="Должность"
                      value={person?.position ?? "Нет данных"}
                    />
                  </Block>

                  <Block title="Куда" className="mb-0">
                    <InfoItem
                      label="Департамент"
                      value={person?.newDepartment?.name ?? "Нет данных"}
                    />
                    <InfoItem
                      label="Тип учреждения"
                      value={person?.newSubDepartment?.name ?? "Нет данных"}
                    />
                    <InfoItem
                      label="Отдел/управление"
                      value={person?.newDivision ?? "Нет данных"}
                    />
                    <InfoItem
                      label="Должность"
                      value={person?.newPosition ?? "Нет данных"}
                    />
                  </Block>
                </div>
              )}
            </Block>

            <section className="mb-8">
              <div className="my-8">
                <h2 className="text-xl font-bold mb-3">Связанные документы:</h2>
                <div className="flex gap-3 mt-2">
                  {person?.candidate.resumeUrl && (
                    <a
                      href={person.candidate.resumeUrl}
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
