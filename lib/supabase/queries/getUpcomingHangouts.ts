export interface UpcomingHangout {
  id: string;
  title: string;
  imageUrl: string;
  time: string;
  location: string;
  members: number;
  daysUntil: number;
}

const upcomingHangouts: UpcomingHangout[] = [
  {
    id: "u1",
    title: "Beach Volleyball",
    imageUrl:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=60",
    time: "Tomorrow, 3 PM",
    location: "Santa Monica Beach",
    members: 5,
    daysUntil: 1,
  },
  {
    id: "u2",
    title: "Hiking Trip",
    imageUrl:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=60",
    time: "Saturday, 8 AM",
    location: "Griffith Park",
    members: 8,
    daysUntil: 3,
  },
];

export default upcomingHangouts;
