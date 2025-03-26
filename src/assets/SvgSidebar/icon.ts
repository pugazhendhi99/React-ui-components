// icons.ts
import SvgDashboard from "./SvgDashboard";
import SvgFlat from "./SvgFlat";
import SvgRequest from "./SvgRequest";
import SvgMaintenance from "./SvgMaintenance";
import SvgIncome from "./SvgIncome";
import SvgHelpdesk from "./SvgHelpdesk";
import SvgAdminForum from "./SvgAdminforum";
import SvgAnnouncement from "./SvgAnnouncement";
import SvgContactBook from "./SvgContactbook";
import SvgDiesel from "./SvgDiesel";
import SvgIcon from "./SvgDieselgenerator";
import SvgEBmeter from "./SvgEBmeter";
import SvgForum from "./SvgForum";
import SvgMeeting from "./SvgMeeting";
import SvgSos from "./SvgSos";
import SvgStaff from "./SvgStaff";
import SvgWaterlog from "./SvgWaterlog";
import SvgStp from "./SvgStp";
import SvgPolls from "./SvgPolls";

const Icons: Record<string, React.FC<{ fill?: string; width?: number; height?: number }>> = {
  ic_homefy_dashboard: SvgDashboard,
  ic_homefy_flat: SvgFlat,
  ic_homefy_requests: SvgRequest,
  ic_homefy_maintenance: SvgMaintenance,
  ic_homefy_cash_flow: SvgIncome,
  ic_homefy_complaint: SvgHelpdesk,
  ic_homefy_admin_forum: SvgAdminForum,
  ic_homefy_annoucement: SvgAnnouncement,
  ic_homefy_contact_book: SvgContactBook,
  ic_homefy_diesel: SvgDiesel,
  ic_homefy_diesel_generator: SvgIcon,
  ic_homefy_eb_meter: SvgEBmeter,
  ic_meetings: SvgMeeting,
  ic_homefy_sos: SvgSos,
  ic_homefy_staff_management: SvgStaff,
  ic_homefy_waterlog: SvgWaterlog,
  ic_homefy_forum: SvgForum,
  ic_homefy_stp: SvgStp,  
  ic_homefy_polls: SvgPolls,

  // Add more icons dynamically here
};

export default Icons;
