// One icon for each place: test tube, bed, surgery lamp, hospital, X-ray film
export const places: Record<string, string> = {
  "lab-technician": "M8 3h8M9 3v14a3 3 0 0 0 6 0V3M9 12h6",
  "patient-care": "M3 6v13M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-8v6M6.500 13a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3z",
  "operation-theatre": "M12 3v4M5 14a7 7 0 0 1 14 0zM8.500 17.500l-1 3M15.500 17.500l1 3M12 17.500v3",
  "general-duty": "M5 21V4h14v17M3 21h18M12 7.500v5M9.500 10h5M10 21v-4.500h4V21",
  "x-ray": "M5 3h14v18H5zM12 7v10M9 9.500c2-.8 4-.8 6 0M8.500 12.500c2.200-.8 4.800-.8 7 0M9 15.500c2-.8 4-.8 6 0",
};
// The footer's other icons, in the same line style
export const icons: Record<string, string> = {
  WhatsApp: "M3.500 20.500l1.300-4.300a8.500 8.500 0 1 1 3.200 3.100zM9 8.200c-.9.9-.6 2.700 1.300 4.700s3.900 2.500 4.900 1.500l.4-.9-2-1.100-.9.8c-1-.4-1.800-1.200-2.200-2.200l.8-.9-1.100-2z",
  Phone: "M8 3.500H4.500c-.6 0-1 .5-1 1C4 13 11 20 19.500 20.500c.5 0 1-.4 1-1V16l-4.500-1.500-2 2A13 13 0 0 1 7.500 10l2-2z",
  Email: "M3 5.500h18v13H3zM3.500 6l8.500 7 8.500-7",
  Address: "M12 21s7-6.200 7-11.500a7 7 0 1 0-14 0C5 14.800 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z",
  Home: "M3.500 11 12 4l8.500 7M5.500 9.500V20h13V9.500M10 20v-5.500h4V20",
  // a teacher at the board, girls together, the college building
  Teachers: "M10.500 4H21v11h-8M6 9.500a2.250 2.250 0 1 0 0-4.500 2.250 2.250 0 0 0 0 4.500zM2.500 20v-4.500a3.500 3.500 0 0 1 3.500-3.500h2l5.500-3.500M9.500 20v-5",
  "College life": "M12 11.500a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6.500 19.500c.3-3.500 2.400-5.500 5.500-5.500s5.200 2 5.500 5.500M5.500 11.500a2.200 2.200 0 0 1 .8-4.200M1.500 17.500c.2-2 1.200-3.500 3-4M18.500 11.500a2.200 2.200 0 0 0-.8-4.200M22.500 17.500c-.2-2-1.200-3.500-3-4",
  About: "M2.500 20.500h19M4.500 20.500V12L12 7.500l7.500 4.500v8.500M12 7.500V2.500h4v2.500h-4M10 20.500V16h4v4.500M7.500 14.500v2M16.500 14.500v2",
  // test tube, bed, scalpel, wheelchair, X-ray film
  "Lab technician": places["lab-technician"],
  "Patient care": places["patient-care"],
  "Operation theatre": "M3 21 12.500 11.500M12.500 11.500 18 3c2.500 2.500 2.500 8-2.500 11.500z",
  "General duty": "M7 3.500h2.500V12h7l2.500 6.500h2M9.500 7.500h5M7 10.500a5.500 5.500 0 1 0 7.300 6.500",
  "X-ray": places["x-ray"],
};
