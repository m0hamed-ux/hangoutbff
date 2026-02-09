import { HangoutBoxProps } from "@/const/types";

const popularHangouts: HangoutBoxProps[] = [
  {
    id: "p1",
    title: "Sunset Yoga",
    imageUrl:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=60",
    time: "Today, 6 PM",
    location: "Venice Beach",
    members: 12,
    mainMembers: [
      {
        name: "Sara Lee",
        avatarUrl: "https://randomuser.me/api/portraits/women/10.jpg",
      },
      {
        name: "Mike Chen",
        avatarUrl: "https://randomuser.me/api/portraits/men/11.jpg",
      },
    ],
    interests: ["Yoga", "Wellness"],
  },
  {
    id: "p2",
    title: "Coffee & Code",
    imageUrl:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=60",
    time: "Tomorrow, 10 AM",
    location: "Blue Bottle Coffee",
    members: 6,
    mainMembers: [
      {
        name: "Jake Park",
        avatarUrl: "https://randomuser.me/api/portraits/men/12.jpg",
      },
      {
        name: "Lily Wong",
        avatarUrl: "https://randomuser.me/api/portraits/women/13.jpg",
      },
    ],
    interests: ["Tech", "Networking"],
  },
  {
    id: "p3",
    title: "Live Jazz Night",
    imageUrl:
      "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?auto=format&fit=crop&w=800&q=60",
    time: "Friday, 8 PM",
    location: "The Blue Note",
    members: 20,
    mainMembers: [
      {
        name: "Nina Simone",
        avatarUrl: "https://randomuser.me/api/portraits/women/14.jpg",
      },
      {
        name: "Ray Charles",
        avatarUrl: "https://randomuser.me/api/portraits/men/15.jpg",
      },
    ],
    interests: ["Music", "Social"],
  },
  {
    id: "p4",
    title: "Photography Walk",
    imageUrl:
      "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=800&q=60",
    time: "Saturday, 4 PM",
    location: "Downtown Arts District",
    members: 9,
    mainMembers: [
      {
        name: "Emma Davis",
        avatarUrl: "https://randomuser.me/api/portraits/women/16.jpg",
      },
      {
        name: "Tom Hardy",
        avatarUrl: "https://randomuser.me/api/portraits/men/17.jpg",
      },
    ],
    interests: ["Photography", "Art"],
  },
];

export default popularHangouts;
