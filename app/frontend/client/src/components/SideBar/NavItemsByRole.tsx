import { ElokalesKeys } from "@/shared/Enums/ElokalesKeys";
import { ERoutesPath } from "@/shared/Enums/RoutesPath";
import {
  AiOutlineCalendar,
  AiOutlineUser,
  AiOutlinePullRequest,
  AiOutlineUserAdd,
  AiOutlineFileDone,
} from "react-icons/ai";
import { FiUsers, FiCheckSquare, FiSettings } from "react-icons/fi";

export const navItemsByRole = {
  ROLE_ADMIN: [
    {
      path: ERoutesPath.HOME,
      label: ElokalesKeys.CALENDAR,
      icon: <AiOutlineCalendar />,
    },
    {
      path: ERoutesPath.HOME_INTERVIEWEES,
      label: ElokalesKeys.INTERVIEWEES,
      icon: <FiUsers />,
    },
    {
      path: ERoutesPath.HOME_RESULTS,
      label: ElokalesKeys.RESULTS,
      icon: <FiCheckSquare />,
    },
    {
      path: ERoutesPath.HOME_POLYGRAPHERS,
      label: ElokalesKeys.USERS,
      icon: <AiOutlineUser />,
    },
    {
      path: ERoutesPath.HOME_SETTINGS,
      label: ElokalesKeys.SETTINGS,
      icon: <FiSettings />,
    },
  ],
  ROLE_HR: [
    {
      path: ERoutesPath.HOME,
      label: ElokalesKeys.CALENDAR,
      icon: <AiOutlineCalendar />,
    },
    {
      path: ERoutesPath.HOME_INTERVIEWEES,
      label: ElokalesKeys.INTERVIEWEES,
      icon: <FiUsers />,
    },
    {
      path: ERoutesPath.HOME_SLOT_REQUEST,
      label: ElokalesKeys.SLOT_REQUEST,
      icon: <AiOutlinePullRequest />,
    },
  ],
  ROLE_CURATOR: [
    {
      path: ERoutesPath.HOME,
      label: ElokalesKeys.CALENDAR,
      icon: <AiOutlineCalendar />,
    },
    {
      path: ERoutesPath.HOME_CANDIDATES_CURATOR,
      label: ElokalesKeys.INTERVIEWEES,
      icon: <FiUsers />,
    },
    {
      path: ERoutesPath.HOME_ADD_HR,
      label: ElokalesKeys.ADD_HR,
      icon: <AiOutlineUserAdd />,
    },
    {
      path: ERoutesPath.HOME_POLYGRAPHERS,
      label: ElokalesKeys.ADD_POLYGRAPH,
      icon: <AiOutlineUserAdd />,
    },
    {
      path: ERoutesPath.HOME_ADD_CANDIDATE,
      label: ElokalesKeys.ADD_CANDIDATE,
      icon: <AiOutlineUserAdd />,
    },
  ],
  ROLE_POLYGRAPHOLOGIST: [
    {
      path: ERoutesPath.HOME,
      label: ElokalesKeys.CALENDAR,
      icon: <AiOutlineCalendar />,
    },
    {
      path: ERoutesPath.HOME_MY_CANDIDATES_POLY,
      label: ElokalesKeys.INTERVIEWEES,
      icon: <FiUsers />,
    },
    {
      path: ERoutesPath.HOME_CONCLUSIONS,
      label: ElokalesKeys.RESULTS,
      icon: <AiOutlineFileDone />,
    },
  ],
};
