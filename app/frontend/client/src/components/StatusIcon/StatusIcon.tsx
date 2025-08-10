import React from "react";
import { FiCheckCircle } from "react-icons/fi";
import { MdErrorOutline, MdWarningAmber } from "react-icons/md";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { StatusIconProps } from "@/shared/types/Status";

const STATUS_DATA = {
  completed: {
    icon: <FiCheckCircle className="h-6 w-6 text-green-600" />,
    tooltip: "Отработано полностью",
  },
  "no-report": {
    icon: <MdErrorOutline className="h-6 w-6 text-red-500" />,
    tooltip: "Не подгружен отчет/не заполнена карточка тестируемого",
  },
  "no-decision": {
    icon: <MdWarningAmber className="h-6 w-6 text-yellow-500" />,
    tooltip: "Не стоит «решение руководства» (админа)",
  },
};

export const StatusIcon: React.FC<StatusIconProps> = ({ status }) => {
  const currentStatus = status ?? "no-decision";
  const { icon, tooltip } = STATUS_DATA[currentStatus];

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="flex items-center justify-center cursor-pointer">
          {icon}
        </div>
      </TooltipTrigger>
      <TooltipContent side="top" align="center">
        {tooltip}
      </TooltipContent>
    </Tooltip>
  );
};
