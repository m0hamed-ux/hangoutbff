export interface NearbyHangout {
  id: string;
  title: string;
  imageUrl: string;
  category: string;
  time: string;
  distance: string;
  location: string;
  members: number;
  mainMembers: Array<{ name: string; avatarUrl: string }>;
  lat: number;
  lng: number;
}

const nearbyHangouts: NearbyHangout[] = [
  {
    id: "n1",
    title: "Sunset Yoga at Central Park",
    imageUrl:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=60",
    category: "Outdoors",
    time: "Starts in 30m",
    distance: "0.4 mi",
    location: "Central Park",
    members: 7,
    mainMembers: [
      {
        name: "Sara",
        avatarUrl: "https://randomuser.me/api/portraits/women/10.jpg",
      },
      {
        name: "Mike",
        avatarUrl: "https://randomuser.me/api/portraits/men/11.jpg",
      },
    ],
    lat: 34.0525,
    lng: -118.2537,
  },
  {
    id: "n2",
    title: "Board Game Night",
    imageUrl:
      "https://images.unsplash.com/photo-1611371805429-8b5c1b2c34ba?auto=format&fit=crop&w=800&q=60",
    category: "Gaming",
    time: "Today, 7 PM",
    distance: "0.8 mi",
    location: "The Game Parlour",
    members: 5,
    mainMembers: [
      {
        name: "Jake",
        avatarUrl: "https://randomuser.me/api/portraits/men/12.jpg",
      },
      {
        name: "Lily",
        avatarUrl: "https://randomuser.me/api/portraits/women/13.jpg",
      },
    ],
    lat: 34.0555,
    lng: -118.26,
  },
  {
    id: "n3",
    title: "Taco Crawl Downtown",
    imageUrl:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=60",
    category: "Food",
    time: "Tomorrow, 12 PM",
    distance: "1.2 mi",
    location: "Grand Central Market",
    members: 10,
    mainMembers: [
      {
        name: "Carlos",
        avatarUrl: "https://randomuser.me/api/portraits/men/14.jpg",
      },
      {
        name: "Nina",
        avatarUrl: "https://randomuser.me/api/portraits/women/15.jpg",
      },
    ],
    lat: 34.0488,
    lng: -118.249,
  },
  {
    id: "n4",
    title: "Morning Run Club",
    imageUrl:
      "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=800&q=60",
    category: "Sports",
    time: "Tomorrow, 6 AM",
    distance: "0.3 mi",
    location: "Echo Park Lake",
    members: 12,
    mainMembers: [
      {
        name: "Emma",
        avatarUrl: "https://randomuser.me/api/portraits/women/16.jpg",
      },
      {
        name: "Tom",
        avatarUrl: "https://randomuser.me/api/portraits/men/17.jpg",
      },
    ],
    lat: 34.0562,
    lng: -118.2555,
  },
  {
    id: "n5",
    title: "Open Mic & Poetry",
    imageUrl:
      "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?auto=format&fit=crop&w=800&q=60",
    category: "Music",
    time: "Friday, 8 PM",
    distance: "1.5 mi",
    location: "The Last Bookstore",
    members: 15,
    mainMembers: [
      {
        name: "Olivia",
        avatarUrl: "https://randomuser.me/api/portraits/women/18.jpg",
      },
      {
        name: "Ray",
        avatarUrl: "https://randomuser.me/api/portraits/men/19.jpg",
      },
    ],
    lat: 34.047,
    lng: -118.256,
  },
  {
    id: "n6",
    title: "Sketch & Coffee",
    imageUrl:
      "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=800&q=60",
    category: "Art",
    time: "Saturday, 10 AM",
    distance: "0.9 mi",
    location: "Arts District Cafe",
    members: 6,
    mainMembers: [
      {
        name: "Alice",
        avatarUrl: "https://randomuser.me/api/portraits/women/1.jpg",
      },
      {
        name: "David",
        avatarUrl: "https://randomuser.me/api/portraits/men/3.jpg",
      },
    ],
    lat: 34.051,
    lng: -118.245,
  },
];

export default nearbyHangouts;
