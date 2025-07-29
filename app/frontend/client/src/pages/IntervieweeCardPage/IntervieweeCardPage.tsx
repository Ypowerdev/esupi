import { useParams } from "wouter";
import { useAppSelector } from "@/hooks/hooks";
import { selectEvents } from "@/features/calendar/calendarSlice";

export default function IntervieweeCardPage() {
  const { id: intervieweeId } = useParams<{ id: string }>();
  const {
    id,
    title,
    start,
    end,
    recordType,
    email,
    phone,
    date,
    slotDuration,
    specialistName,
    poligrafologistName,
    department,
    institutionType,
    division,
    position,
    resumeFile,
    resumeLink,
    hrComment,
  } = useAppSelector(selectEvents)[Number(intervieweeId)]; /* FIXME: Убрать не используемое после разработки */

  return (
    <div className="h-full pr-8 pt-6 w-full">
      <div className="flex justify-start items-center mb-6 mt-5">
        <h1 className="text-2xl font-bold">{title}</h1>
        <div className="text-2xl items-center ml-4">
          {/*TODO: обсудить какие будут статусы и как их отображать */}
          статус опроса
        </div>
        <div className="text-2xl items-center ml-4">
          {slotDuration}
        </div>
        <div className="text-2xl items-center ml-4">
          {}
        </div>
      </div>
      <div>Основные данные опрашиваемого:</div>
      <div></div>
      Страница на этапе разработки
      <br />
      На странице будет отображена детальная информация об опрашиваемом лице c
      id: {id}
    </div>
  );
}
