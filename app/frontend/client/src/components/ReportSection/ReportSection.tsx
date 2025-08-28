import React, { ChangeEvent } from "react";

interface ReportSectionProps {
  label: string;
  comment: string;
  onCommentChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  file: File | null;
  onFileChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onFileDelete: () => void;
  textareaId: string;
  fileInputId: string;
  deleteButtonId: string;
  placeholder?: string;
}

export function ReportSection({
  label,
  comment,
  onCommentChange,
  file,
  onFileChange,
  onFileDelete,
  textareaId,
  fileInputId,
  deleteButtonId,
  placeholder,
}: ReportSectionProps) {
  const showTextOnly =
    ((textareaId === "hr" || textareaId === "sb") && comment) ||
    textareaId === "polygraphologist";

  const showFileUploader = textareaId === "poly" && fileInputId;

  return (
    <div className="mb-8">
      {showTextOnly && (
        <>
          <label className="block font-medium mb-1 text-gray-700">
            {label}:
          </label>
          <div className="border rounded w-full p-2 min-h-[72px] text-sm mb-3 border-[#12511966] bg-white">
            {comment}
          </div>
        </>
      )}
      {showTextOnly && (
        <>
          <label className="block font-medium mb-1 text-gray-700">
            Загрузить файл отчёта:
          </label>
          <input
            id={fileInputId}
            type="file"
            accept=".pdf,.doc,.docx,.txt"
            onChange={onFileChange}
            className="text-sm w-[118px] cursor-pointer"
          />
          {file && (
            <div className="mt-1 flex items-center gap-3 text-green-700 text-sm">
              <span>Файл выбран: {file.name}</span>
              <button
                id={deleteButtonId}
                type="button"
                onClick={onFileDelete}
                className="text-red-600 hover:text-red-800 underline text-xs"
                aria-label="Удалить выбранный файл"
              >
                Удалить
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
