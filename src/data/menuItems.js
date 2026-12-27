export const managerMenuItems = [
  {
    title: "Dashboard",
    path: "/manager",
  },
  {
    title: "Students",
    path: "/manager/students",
  },
  {
    title: "Teachers",
    path: "/manager/teachers",
  },
  {
    title: "Academic",
    children: [
      {
        title: "Classes",
        path: "/manager/classes",
      },
      {
        title: "Terms",
        path: "/manager/terms",
      },
      {
        title: "Registration",
        path: "/manager/registration",
      },
      {
        title: "Grades",
        path: "/manager/grades",
      },
    ],
  },
  {
    title: "Finance",
    path: "/manager/finance",
  },
  {
    title: "Reports",
    path: "/manager/reports",
  },
  {
    title: "Settings",
    path: "/manager/settings",
  },
];