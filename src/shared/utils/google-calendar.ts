// Google Calendar helpers for creating and deleting events in the signed-in admin's configured calendar.
import { supabase } from "../lib/supabase";

interface CalendarConfig {
  email: string
  calendar_id: string
}

interface GoogleCalendarEventResponse {
  id?: string
}

// Reads the signed-in admin's calendar target from user_config.
export const getCurrentUserCalendarConfig = async (): Promise<CalendarConfig> => {
  const { data: { session } } = await supabase.auth.getSession();
  const email = session?.user.email?.trim().toLowerCase();

  if (!email) {
    throw new Error("You must be signed in to use Google Calendar sync.");
  }

  const { data, error } = await supabase
    .from("user_config")
    .select("email, calendar_id")
    .eq("email", email)
    .single();

  if (error || !data?.calendar_id) {
    throw new Error("Calendar sync is not configured for your account.");
  }

  return data;
};

// Creates a one-hour Google Calendar event and returns the event id for later deletion.
export const createGoogleCalendarEvent = async (appointmentData: {
  name: string;
  contact_number: string | number;
  notes?: string;
  preferred_date: string;
  preferred_time: string;
}): Promise<string> => {
  const { data } = await supabase.auth.getSession();
  const googleToken = data.session?.provider_token;

  if (!googleToken) {
    throw new Error("Google Calendar access is unavailable. Please sign in with Google again.");
  }

  console.info("Creating Google Calendar event for appointment:", appointmentData); // Debug log
  console.info("Google token present:", !!googleToken); // Debug log
  console.info("Fetching calendar config..."); // Debug log
  console.info("name:", appointmentData.name); // Debug log
  console.info("contact_number:", appointmentData.contact_number); // Debug log
  console.info("preferred_date:", appointmentData.preferred_date); // Debug log
  console.info("preferred_time:", appointmentData.preferred_time); // Debug log

  try {
    const config = await getCurrentUserCalendarConfig();
    // Calculate end time (1 hour after start)
    const [hours, minutes] = appointmentData.preferred_time.split(':').map(Number);
    const endHour = (hours + 1).toString().padStart(2, '0');
    const endTime = `${endHour}:${minutes.toString().padStart(2, '0')}:00`;
    const startTime = `${appointmentData.preferred_time}:00`;

    const response = await fetch(`https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(config.calendar_id)}/events`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${googleToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        summary: "Client Appointment: " + appointmentData.name,
        description: `Contact: ${appointmentData.contact_number}\nNotes: ${appointmentData.notes || ''}`,
        start: {
          dateTime: `${appointmentData.preferred_date}T${startTime}`,
          timeZone: "Asia/Manila",
        },
        end: {
          dateTime: `${appointmentData.preferred_date}T${endTime}`,
          timeZone: "Asia/Manila",
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Google API responded with status: ${response.status}`);
    }

    const event = await response.json() as GoogleCalendarEventResponse;

    if (!event.id) {
      throw new Error("Google Calendar did not return an event id.");
    }

    return event.id;
  } catch (err) {
    console.error("Failed to create Google Calendar event:", err);
    throw err;
  }
};

// Deletes a previously stored Google Calendar event from the signed-in admin's configured calendar.
export const deleteGoogleCalendarEvent = async (eventId: string): Promise<void> => {
  const { data } = await supabase.auth.getSession();
  const googleToken = data.session?.provider_token;

  if (!googleToken) {
    throw new Error("Google Calendar access is unavailable. Please sign in with Google again.");
  }

  const config = await getCurrentUserCalendarConfig();
  const response = await fetch(`https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(config.calendar_id)}/events/${encodeURIComponent(eventId)}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${googleToken}`,
    },
  });

  if (!response.ok && response.status !== 404) {
    throw new Error(`Google API responded with status: ${response.status}`);
  }
};
