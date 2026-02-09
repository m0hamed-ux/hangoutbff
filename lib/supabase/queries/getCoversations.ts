import { Conversation } from "@/const/types";

const getCobersations = async () => {
  // wait 2s
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return [
    {
      id: "1",
      name: "Weekend Hiking Crew",
      lastMessage: "Who's bringing the snacks?",
      sentBy: "John Doe",
      time: "2:30 PM",
      avatarUrl: "https://randomuser.me/api/portraits/men/1.jpg",
      members: 5,
      isRead: false,
    },
    {
      id: "2",
      name: "Coffee & Code",
      lastMessage: "See you all at 10am!",
      sentBy: "Jane Smith",
      time: "1:15 PM",
      avatarUrl: "https://randomuser.me/api/portraits/women/2.jpg",
      members: 8,
      isRead: true,
    },
    {
      id: "3",
      name: "Friday Board Games",
      lastMessage: "I'll bring Catan this time",
      sentBy: "Bob Johnson",
      time: "12:00 PM",
      avatarUrl: "https://randomuser.me/api/portraits/men/3.jpg",
      members: 4,
      isRead: true,
    },
    {
      id: "4",
      name: "Morning Yoga",
      lastMessage: "New schedule starts Monday",
      sentBy: "You",
      time: "Yesterday",
      avatarUrl: "https://randomuser.me/api/portraits/women/5.jpg",
      members: 12,
      isRead: true,
    },
    {
      id: "5",
      name: "Pickup Basketball",
      lastMessage: "Court 3 is available at 6pm",
      sentBy: "Mike Chen",
      time: "Yesterday",
      avatarUrl: "https://randomuser.me/api/portraits/men/8.jpg",
      members: 10,
      isRead: false,
    },
  ] as Conversation[];
};

export default getCobersations;
