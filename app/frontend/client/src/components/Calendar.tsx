import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction';

import { CalendarOptions } from '@fullcalendar/core'

export default function Calendar(props: CalendarOptions) {
  return (
    <FullCalendar
      plugins={[ dayGridPlugin, interactionPlugin ]}
      editable={true}
      initialView="dayGridMonth"
      locale={"ru"}
      buttonText={{
        today: 'сегодня',
        month: 'месяц',
        week: 'неделя',
        day: 'день',
        list: 'лист'
      }}
      {...props}
    />
  )
}