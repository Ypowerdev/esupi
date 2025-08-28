import React from "react";
import { FiCheckCircle } from "react-icons/fi";
import {
  MdCalendarMonth,
  MdErrorOutline,
  MdWarningAmber,
} from "react-icons/md";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { StatusIconProps } from "@/shared/types/Status";
import { ECommonFields } from "@/shared/Enums/ECommonFields";
import { ElokalesKeys } from "@/shared/Enums/ElokalesKeys";
import { BiSolidError } from "react-icons/bi";

export const STATUS_DATA = {
  [ECommonFields.CANCELED]: {
    icon: <BiSolidError className="h-6 w-6 text-red-500" />,
    tooltip: ElokalesKeys.STATUS_CANCELED,
  },
  [ECommonFields.SCHEDULED]: {
    icon: <MdCalendarMonth className="h-6 w-6 text-gray-500" />,
    tooltip: ElokalesKeys.STATUS_SCHEDULED,
  },
  [ECommonFields.NO_DECISION]: {
    icon: <MdWarningAmber className="h-6 w-6 text-yellow-500" />,
    tooltip: ElokalesKeys.STATUS_NO_DECISION,
  },
  [ECommonFields.NO_REPORT]: {
    icon: <MdErrorOutline className="h-6 w-6 text-red-500" />,
    tooltip: ElokalesKeys.STATUS_NO_REPORT,
  },
  [ECommonFields.COMPLETED]: {
    icon: <FiCheckCircle className="h-6 w-6 text-green-600" />,
    tooltip: ElokalesKeys.STATUS_COMPLETED,
  },
} as const;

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
