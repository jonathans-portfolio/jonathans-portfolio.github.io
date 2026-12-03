export type RoomId = "01" | "02" | "03" | "04" | "05" | "06";

export type Room = {
  id: RoomId;
  name: string;
  short: string;
  href: string;
  note: string;
  night?: boolean;
};

export const rooms: Room[] = [
  { id: "01", name: "Campaigns", short: "Campaigns", href: "/work#room-01", note: "Brand campaigns and motion advertising, as independent concepts" },
  { id: "02", name: "Poster Hall", short: "Posters", href: "/posters", note: "Eleven posters hung salon-style" },
  { id: "03", name: "Motion", short: "Motion", href: "/work#room-03", note: "Real-time motion pieces in a dark room", night: true },
  { id: "04", name: "Product", short: "Product", href: "/work#room-04", note: "Industrial design studies you can turn in your hands" },
  { id: "05", name: "Identity", short: "Identity", href: "/work#room-05", note: "Complete brand systems, not lone logos" },
  { id: "06", name: "Digital", short: "Digital", href: "/work#room-06", note: "Interfaces you can actually use" },
];

export const roomById = (id: RoomId) => rooms.find((r) => r.id === id)!;

/** Non-gallery spaces of the pavilion, used by the floor plan and wayfinding. */
export const spaces = [
  { code: "00", name: "Home", href: "/" },
  { code: "AB", name: "About", href: "/about", note: "Who's behind this" },
  { code: "SV", name: "Services", href: "/services", note: "What I can do for you" },
  { code: "LB", name: "Lab", href: "/lab", note: "Experiments and unfinished stuff" },
  { code: "HI", name: "Guestbook", href: "/contact", note: "Say hi" },
  { code: "ALL", name: "All work", href: "/work", note: "Every project in one list" },
] as const;
