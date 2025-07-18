'use client'

import { useEffect, useRef, useState } from 'react'

// MUI
import { useTheme } from '@mui/material/styles'

// FullCalendar Plugins
import FullCalendar from '@fullcalendar/react'
import listPlugin from '@fullcalendar/list'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'

// Service
import calendarService from '@/services/calendar/calendar.service'

const blankEvent = {
  title: '',
  start: '',
  end: '',
  allDay: false,
  url: '',
  extendedProps: {
    calendar: '',
    guests: [],
    description: ''
  }
}

const Calendar = ({
  calendarsColor,
  handleLeftSidebarToggle,
  selectedCalendars,            // ✅ from parent
  setCalendarApi: setParentCalendarApi,
  setSelectedEvent,
  events,
  setEvents,
  fetchEvents
}) => {
  const theme = useTheme()
  const calendarRef = useRef()

  const [calendarApi, setCalendarApi] = useState(null)
  const [filteredEvents, setFilteredEvents] = useState([])

  useEffect(() => {
    if (!calendarApi) {
      const api = calendarRef.current?.getApi()
      setCalendarApi(api)
      setParentCalendarApi(api)
    }
  }, [calendarApi, setParentCalendarApi])

  useEffect(() => {
    const filtered = events.filter(event =>
      selectedCalendars.includes(event.extendedProps?.calendar?.trim())
    )
    setFilteredEvents(filtered)
  }, [events, selectedCalendars])

  const calendarOptions = {
    ref: calendarRef,
    events: filteredEvents,   
    plugins: [interactionPlugin, dayGridPlugin, timeGridPlugin, listPlugin],
    initialView: 'dayGridMonth',
    editable: true,
    eventResizableFromStart: true,
    dragScroll: true,
    navLinks: true,
    dayMaxEvents: 2,
    direction: theme.direction,
    headerToolbar: {
      start: 'sidebarToggle, prev, next, title',
      end: 'dayGridMonth,timeGridWeek,timeGridDay,listMonth'
    },
    views: {
      week: {
        titleFormat: { year: 'numeric', month: 'short', day: 'numeric' }
      }
    },
    eventClassNames({ event }) {
      const colorName = calendarsColor[event._def.extendedProps.calendar]
      return [`event-bg-${colorName}`]
    },
    eventClick({ event, jsEvent }) {
      jsEvent.preventDefault()
      setSelectedEvent(event)
      if (event.url) window.open(event.url, '_blank')
    },
    customButtons: {
      sidebarToggle: {
        icon: 'tabler tabler-menu-2',
        click: handleLeftSidebarToggle
      }
    },
    dateClick(info) {
      const newEvent = {
        ...blankEvent,
        start: info.date,
        end: info.date,
        allDay: true
      }
      setSelectedEvent(newEvent)
    },
    eventDrop: async ({ event }) => {
      try {
        await calendarService.updateEvent(event.id, {
          title: event.title,
          start: event.start,
          end: event.end,
          allDay: event.allDay
        })
        fetchEvents()
      } catch (err) {
       
      }
    },
    eventResize: async ({ event }) => {
      try {
        await calendarService.updateEvent(event.id, {
          title: event.title,
          start: event.start,
          end: event.end,
          allDay: event.allDay
        })
        fetchEvents()
      } catch (err) {
        console.error('Event resize update failed', err)
      }
    }
  }

  return <FullCalendar {...calendarOptions} />
   // <AddEventSidebar
      //   selectedEvent={selectedEventLocal}
      //   setSelectedEvent={setSelectedEventLocal}
      //   events={events}
      //   fetchEvents={() => fetchEvents()}
      //   setEvents={setEvents}
      //   addEventSidebarOpen={addEventSidebarOpen}
      //   handleAddEventSidebarToggle={handleAddEventSidebarToggle}
      // />
}

export default Calendar


