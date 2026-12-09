// Plain-text site summary for AI assistants and answer engines (https://llmstxt.org).
import { getUpcomingExamSessions } from "@/lib/exam-sessions";
import { EXAM_FEE_USD, LINKS, nets, PLACES, SITE, TECHNICIAN_CLASS } from "@/lib/site-data";

export const revalidate = 3600;

function page(path: string, title: string, summary: string) {
  return `- [${title}](${SITE.url}${path}): ${summary}`;
}

export async function GET() {
  const upcomingExams = await getUpcomingExamSessions();
  const examLines =
    upcomingExams.length > 0
      ? upcomingExams.map((session) => `- ${session.label}`)
      : ["- Dates coming soon; see the Testing page for the next scheduled session."];

  const body = [
    `# ${SITE.name} (${SITE.shortName}, ${SITE.callsign})`,
    "",
    `> ${SITE.name} is a 501(c)(3) nonprofit amateur (ham) radio club in ${SITE.city}, serving Helena and Lewis and Clark County. The club offers free license classes, FCC license exams, mentoring for new operators, weekly on-air nets, and emergency communications (ARES) training.`,
    "",
    "## Key facts",
    "",
    `- Club callsign: ${SITE.callsign}`,
    `- ARRL-affiliated club since ${SITE.arrlAffiliationLabel}.`,
    `- Monthly meeting: first non-holiday Monday of each month at 7:00 PM, ${PLACES.meeting.name}, ${PLACES.meeting.streetAddress}, Helena, MT ${PLACES.meeting.postalCode}. Visitors welcome; an online Google Meet option is available.`,
    `- License classes: free Technician License Class (six weeks, no experience required; next class: ${TECHNICIAN_CLASS.scheduleLabel}, at the ${PLACES.technicianClass.name}, ${PLACES.technicianClass.streetAddress}, Helena, MT; limited to ${TECHNICIAN_CLASS.capacity} students, registration open at ${SITE.url}/classes). General License Class for licensed Technicians.`,
    `- License exams: in-person Volunteer Examiner sessions about every 6 weeks at the ${PLACES.testing.name}, ${PLACES.testing.streetAddress}, Helena, MT. All license classes. Fee $${EXAM_FEE_USD}. Register at ${LINKS.TESTING_REGISTRATION_URL}`,
    `- Local repeater: Belmont repeater ${SITE.repeater}, ${SITE.repeaterTone} tone. Backup simplex ${SITE.backupSimplex}.`,
    `- Nets: ${nets.map((net) => `${net.name} at ${net.time} on the ${net.frequency}`).join("; ")}.`,
    "- Mentoring: the Ham-101 program pairs newly licensed operators with an experienced club mentor.",
    "- Nonprofit: Capital City Amateur Radio Club Inc., 501(c)(3), EIN 81-0506653.",
    `- Contact: ${SITE.url}/join-contact`,
    "",
    "## Upcoming exam sessions",
    "",
    ...examLines,
    "",
    "## Pages",
    "",
    page("/get-licensed", "Get Licensed", "How to get an amateur radio license in Helena, Montana, and the license levels."),
    page("/classes", "License Classes", "Free Technician class, General class, curriculum, Ham-101 mentorship, and class FAQ."),
    page("/testing", "Exam Testing", "In-person FCC license exam dates, fee, what to bring, and how to register."),
    page("/meetings-nets", "Meetings & Nets", "Monthly club meeting, weekly nets, coffee meetups, and repeater information."),
    page("/ares", "ARES / LCARES", "Lewis and Clark County Amateur Radio Emergency Service."),
    page("/ares/ares-training", "ARES Training", "Emergency communications training resources."),
    page("/news", "News & Updates", "Recent club news, events, and announcements."),
    page("/newsletter", "Newsletter", "Monthly club newsletter archive."),
    page("/about", "About CCARC", "Mission, officers, nonprofit registration, and history."),
    page("/about/n7rb-bio", "History of N7RB", "The story of Dick Beaton, N7RB, whose callsign the club carries."),
    page("/join-contact", "Join / Contact", "Sign up for club updates, contact the club, or apply for membership."),
    page("/dues", "Pay Dues or Donate", "Pay annual club dues online or by check, or make a tax-deductible donation."),
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
