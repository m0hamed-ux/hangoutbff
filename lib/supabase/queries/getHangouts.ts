import { HangoutBoxProps } from "@/const/types";

const hangouts = [
    {
      id: '1',
      title: 'Beach Volleyball',
      imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=60',
      time: 'Tomorrow, 3 PM',
      location: 'Santa Monica Beach',
      members: 5,
      mainMembers: [
        {
          id: 'u1',
          name: 'Alice Johnson',
          avatarUrl: 'https://randomuser.me/api/portraits/women/1.jpg',
        },
        {
          id: 'u3',
          name: 'Bob Smith',
          avatarUrl: 'https://randomuser.me/api/portraits/women/2.jpg',
        },
        {
          id: 'u4',
          name: 'Bob Smith',
          avatarUrl: 'https://randomuser.me/api/portraits/men/6.jpg',
        },
      ],
      interests: ['Sports', 'Outdoors', 'Social']
    },
    {
      id: '2',
      title: 'Hiking Trip',
      imageUrl: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=60',
      time: 'Saturday, 8 AM',
      location: 'Griffith Park',
      members: 8,
      mainMembers: [
        {
          id: 'u2',
          name: 'Bob Smith',
          avatarUrl: 'https://randomuser.me/api/portraits/men/2.jpg',
        },
        {
          id: 'u3',
          name: 'Bob Smith',
          avatarUrl: 'https://randomuser.me/api/portraits/women/2.jpg',
        },
        {
          id: 'u4',
          name: 'Bob Smith',
          avatarUrl: 'https://randomuser.me/api/portraits/men/6.jpg',
        },
      ],
      interests: ['Hiking', 'Nature', 'Adventure']
    },
  ];

  export default hangouts as HangoutBoxProps[];