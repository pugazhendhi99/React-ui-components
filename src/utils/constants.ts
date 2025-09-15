import { ROUTES } from './routes';

export interface SidebarItems {
  title: string;
  path: string;
  icon: string;
  
}

// types.ts
export type Base64File = {
  file: string;
  fileName: string;
};

export type FormValueType = Base64File | Base64File[];

export interface SidebarMenu {
  title: string;
  items: SidebarItems[];
}
export const REG_REMOVE_EXTENSION = /\.[^/.]+$/
export const MAX_TABLE_ITEMS = 10
export const sidebarSections: SidebarMenu[] = [

  {
    title: "COMMUNITY",
    items: [
      {
        title: "Dashboard",
        path: ROUTES.COMMUNITY.DASHBOARD,
        icon: "ic_homefy_dashboard",
      },

      { title: "Flats",
        path: ROUTES.COMMUNITY.FLATS, 
        icon: "ic_homefy_flat", 
      },

      { title: "Requests",
        path: ROUTES.COMMUNITY.REQUESTS, 
        icon: "ic_homefy_requests", 
      },

    ],
  },

  {
    title: "MONEY",
    items: [
      { title: "Maintenance"
        , path: ROUTES.MONEY.MAINTENANCE, 
        icon: "ic_homefy_maintenance", 
       },

      { title: "Income & Expense",
        path: ROUTES.MONEY.INCOME_EXPENSE, 
        icon: "ic_homefy_cash_flow", 
        }

    ],
  },

  {
    title: "CONNECTION",
    items: [
      { title: "Help Desk",
        path: ROUTES.CONNECTION.HELP_DESK, 
        icon: "ic_homefy_complaint",
         },

      { title: "Forum",
        path: ROUTES.CONNECTION.FORUM, 
        icon: "ic_homefy_forum", 
 },

      { title: "Polls",
        path: ROUTES.CONNECTION.POLLS, 
        icon: "ic_homefy_polls",
          },

      { title: "Announcement",
        path: ROUTES.CONNECTION.ANNOUNCEMENT,
         icon: "ic_homefy_annoucement", 
        },

      { title: "Meetings",
        path: ROUTES.CONNECTION.MEETINGS, 
        icon: "ic_meetings",
         },

      { title: "Admin Forum",
        path: ROUTES.CONNECTION.ADMIN_FORUM, 
        icon: "ic_homefy_admin_forum", 
         },

      { title: "SOS",
        path: ROUTES.CONNECTION.SOS, 
        icon: "ic_homefy_sos", 
         }

    ],
  },

  {
    title: "READINGS",
    items: [
      { title: "Diesel Tank",
        path: ROUTES.READINGS.DIESEL_TANK, 
        icon: "ic_homefy_diesel",
         },

      { title: "STP",
        path: ROUTES.READINGS.STP, 
        icon: "ic_homefy_stp", 
         },

      { title: "Water Log",
        path: ROUTES.READINGS.WATER_LOG, 
        icon: "ic_homefy_waterlog", 
        },

      { title: "Diesel Generator", 
        path: ROUTES.READINGS.DIESEL_GENERATOR, 
        icon: "ic_homefy_diesel_generator", 
        },

      { title: "EB Meter", 
        path: ROUTES.READINGS.EB_METER, 
        icon: "ic_homefy_eb_meter", 
         }

    ],
  },

  {
    title: "PEOPLE",
    items: [
      { title: "Staff Management", 
        path: ROUTES.PEOPLE.STAFF_MANAGEMENT,
         icon: "ic_homefy_staff_management", 
      },

      { title: "Contact Book", 
        path: ROUTES.PEOPLE.CONTACT_BOOK, 
        icon: "ic_homefy_contact_book", 
        }

    ],
  },
];


export default sidebarSections;
