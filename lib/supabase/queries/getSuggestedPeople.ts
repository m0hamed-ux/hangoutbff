export interface SuggestedPerson {
  id: string;
  name: string;
  avatarUrl: string;
  mutualFriends: number;
  interests: string[];
  isOnline: boolean;
}

const suggestedPeople: SuggestedPerson[] = [
  {
    id: "sp1",
    name: "Alice Johnson",
    avatarUrl: "https://randomuser.me/api/portraits/women/1.jpg",
    mutualFriends: 5,
    interests: ["Sports", "Travel"],
    isOnline: true,
  },
  {
    id: "sp2",
    name: "David Kim",
    avatarUrl: "https://randomuser.me/api/portraits/men/3.jpg",
    mutualFriends: 3,
    interests: ["Music", "Food"],
    isOnline: true,
  },
  {
    id: "sp3",
    name: "Sophia Martinez",
    avatarUrl: "https://randomuser.me/api/portraits/women/4.jpg",
    mutualFriends: 8,
    interests: ["Art", "Technology"],
    isOnline: false,
  },
  {
    id: "sp4",
    name: "James Wilson",
    avatarUrl: "https://randomuser.me/api/portraits/men/5.jpg",
    mutualFriends: 2,
    interests: ["Hiking", "Photography"],
    isOnline: true,
  },
  {
    id: "sp5",
    name: "Olivia Brown",
    avatarUrl: "https://randomuser.me/api/portraits/women/6.jpg",
    mutualFriends: 4,
    interests: ["Yoga", "Music"],
    isOnline: false,
  },
];

export default suggestedPeople;
