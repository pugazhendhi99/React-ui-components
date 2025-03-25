// Corrected the path to 'assets'
// import FlatUnSelected from '../../public/assets/sidebar_icons/ic_homefy_flat.svg';


export const sidebarSections = [
  {
    title: "COMMUNITY",
    items: [
      {
        title: "Dashboard",
        path: "/community/Dashboard",
        icon: '/assets/sidebar_icons/ic_homefy_dashboard.svg',
        whiteIcon: '/assets/sidebar_icons/ic_sel_homefy_dashboard.svg',
      },

      {
        title: "Flats",
        path: "/community/Flat",
        icon:'/assets/sidebar_icons/ic_homefy_flat.svg',
        whiteIcon: '/assets/sidebar_icons/ic_sel_homefy_flat.svg',
      },

      {
        title: "Requests",
        path: "/community/Requests",
        icon: '/assets/sidebar_icons/ic_homefy_requests.svg',
        whiteIcon: '/assets/sidebar_icons/ic_sel_homefy_requests.svg',
      },
    ],
  },


  {
    title: "MONEY",
    whiteIconGroup: '/assets/sidebar_icons/ic_navbar_open_money.svg',
        iconGroup: '/assets/sidebar_icons/ic_navbar_mone.svg',
    items: [
      { title: "Maintenance",
        path: "/money/Maintenance",
        icon:'/assets/sidebar_icons/ic_homefy_bills.svg',
        whiteIcon: '/assets/sidebar_icons/ic_sel_homefy_bills.svg',
       },

      { title: "Income & Expense",
         path: "/money/Income-Expense",
         icon:'/assets/sidebar_icons/ic_homefy_cash_flow.svg',
        whiteIcon: '/assets/sidebar_icons/ic_sel_homefy_cash_flow.svg',

         },
    ],
  },

  
  {
    title: "CONNECTION",
    whiteIconGroup: '/assets/sidebar_icons/ic_navbar_open_connectionsy.svg',
    iconGroup: '/assets/sidebar_icons/ic_navbar_connections.svg',
    items: [
      { title: "Help Desk",
         path: "/connection/Help-Desk",
         icon:'/assets/sidebar_icons/ic_homefy_complaint.svg',
        whiteIcon: '/assets/sidebar_icons/ic_sel_homefy_complaints.svg', 
      },

      { title: "Forum",
        path: "/connection/Forum",
        icon:'/assets/sidebar_icons/ic_homefy_forum.svg',
        whiteIcon: '/assets/sidebar_icons/ic_sel_homefy_forum.svg', 
      },


      { title: "Polls", 
        path: "/connection/Polls", 
        icon:'/assets/sidebar_icons/ic_homefy_polls.svg',
        whiteIcon: '/assets/sidebar_icons/ic_sel_homefy_polls.svg',
      },


      { title: "Announcement",
        path: "/connection/Announcement",
        icon:'/assets/sidebar_icons/ic_homefy_annoucement.svg',
        whiteIcon: '/assets/sidebar_icons/ic_sel_homefy_announcement.svg', 
      },


      { title: "Meetings", 
        path: "/connection/Meetings",
        icon:'/assets/sidebar_icons/ic_meetings.svg',
        whiteIcon: '/assets/sidebar_icons/ic_sel_homefy_meetings.svg', 
      },

      { title: "Admin Forum", 
        path: "/connection/Admin-Forum",
        icon:'/assets/sidebar_icons/ic_homefy_admin_forum.svg',
        whiteIcon: '/assets/sidebar_icons/ic_sel_homefy_admin_forum.svg', 
      },


      { title: "SOS", 
        path: "/connection/Sos",
        icon:'/assets/sidebar_icons/ic_homefy_sos.svg',
        whiteIcon: '/assets/sidebar_icons/ic_sel_homefy_sos.svg',
       },

    ],
  },
  {
    title: "READINGS",
    whiteIconGroup: '/assets/sidebar_icons/ic_navbar_open_reading.svg',
    iconGroup: '/assets/sidebar_icons/ic_navbar_reading.svg',
    items: [
      { title: "Diesel Tank", 
        path: "/readings/Diesel-Tank",
        icon:'/assets/sidebar_icons/ic_homefy_diesel.svg',
        whiteIcon: '/assets/sidebar_icons/ic_homefy_sel_diesel.svg', 
      },

      { title: "STP", 
        path: "/readings/Stp",
        icon:'/assets/sidebar_icons/ic_homefy_stp.svg',
        whiteIcon: '/assets/sidebar_icons/ic_sel_homefy_stp.svg',
      },

      { title: "Water Log", 
        path: "/readings/Water-log", 
        icon:'/assets/sidebar_icons/ic_homefy_waterlog.svg',
        whiteIcon: '/assets/sidebar_icons/ic_sel_homefy_waterlog.svg',
      },

      { title: "Diesel Generator", 
        path: "/readings/Diesel-Generator",
        icon:'/assets/sidebar_icons/ic_homefy_diesel_generator.svg',
        whiteIcon: '/assets/sidebar_icons/ic_sel_homefy_diesel_generator.svg',
       },

      { title: "EB Meter", 
        path: "/readings/Eb-Meter",
        icon:'/assets/sidebar_icons/ic_homefy_eb_meter.svg',
        whiteIcon: '/assets/sidebar_iconsic_sel_homefy_eb_meter.svg', 
      },

    ],
  },
  {
    title: "PEOPLE",
    whiteIconGroup: '/assets/sidebar_icons/ic_navbar_open_people.svg',
    iconGroup: '/assets/sidebar_icons/ic_navbar_people.svg',
    items: [
      { title: "Staff Management", 
        path: "/people/Staff-Management", 
        icon:'/assets/sidebar_icons/ic_homefy_staff_management.svg',
        whiteIcon: '/assets/sidebar_icons/ic_sel_homefy_staff_management.svg',
      },

      { title: "Contact Book",     
        path: "/people/Contact-Book", 
        icon:'/assets/sidebar_icons/ic_homefy_contact_book.svg',    
        whiteIcon: '/assets/sidebar_icons/ic_sel_homefy_contact_book.svg',    
      },
    ],
  },
];

export default sidebarSections;    



