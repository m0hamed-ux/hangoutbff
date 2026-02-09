import { Message } from "@/const/types";

const getMessages = async (conversationId: string) => {
  // wait 1s
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const allMessages: Record<string, Message[]> = {
    "1": [
      {
        id: "m1",
        conversationId: "1",
        text: "Hey everyone! Ready for the hike this weekend?",
        sentBy: "John Doe",
        avatarUrl: "https://randomuser.me/api/portraits/men/1.jpg",
        time: "1:00 PM",
        isMe: false,
      },
      {
        id: "m143",
        conversationId: "1",
        text: "Hey everyone! Ready for the hike this weekend?",
        sentBy: "John Doe",
        avatarUrl: "https://randomuser.me/api/portraits/men/1.jpg",
        time: "1:00 PM",
        isMe: false,
      },
      {
        id: "m2",
        conversationId: "1",
        text: "Absolutely! Which trail are we doing?",
        sentBy: "You",
        avatarUrl: "https://randomuser.me/api/portraits/men/10.jpg",
        time: "1:15 PM",
        isMe: true,
      },
      {
        id: "m3",
        conversationId: "1",
        text: "I was thinking the mountain loop, about 8km",
        sentBy: "John Doe",
        avatarUrl: "https://randomuser.me/api/portraits/men/1.jpg",
        time: "1:30 PM",
        isMe: false,
      },
      {
        id: "m4",
        conversationId: "1",
        text: "Sounds great, I'll pack extra water",
        sentBy: "Sarah Lee",
        avatarUrl: "https://randomuser.me/api/portraits/women/4.jpg",
        time: "2:00 PM",
        isMe: false,
        replyTo: {
          id: "m3",
          sentBy: "John Doe",
          text: "I was thinking the mountain loop, about 8km",
        },
      },
      {
        id: "m5",
        conversationId: "1",
        text: "Who's bringing the snacks?",
        sentBy: "John Doe",
        avatarUrl: "https://randomuser.me/api/portraits/men/1.jpg",
        time: "2:30 PM",
        isMe: false,
      },
    ],
    "2": [
      {
        id: "m6",
        conversationId: "2",
        text: "New coffee spot opened on Main Street!",
        sentBy: "Jane Smith",
        avatarUrl: "https://randomuser.me/api/portraits/women/2.jpg",
        time: "12:00 PM",
        isMe: false,
      },
      {
        id: "m7",
        conversationId: "2",
        text: "Nice! Let's check it out Saturday?",
        sentBy: "You",
        avatarUrl: "https://randomuser.me/api/portraits/men/10.jpg",
        time: "12:30 PM",
        isMe: true,
      },
      {
        id: "m8",
        conversationId: "2",
        text: "I'm in! What time works for everyone?",
        sentBy: "Alex Kim",
        avatarUrl: "https://randomuser.me/api/portraits/men/5.jpg",
        time: "12:45 PM",
        isMe: false,
        replyTo: {
          id: "m7",
          sentBy: "You",
          text: "Nice! Let's check it out Saturday?",
        },
      },
      {
        id: "m9",
        conversationId: "2",
        text: "See you all at 10am!",
        sentBy: "Jane Smith",
        avatarUrl: "https://randomuser.me/api/portraits/women/2.jpg",
        time: "1:15 PM",
        isMe: false,
      },
    ],
    "3": [
      {
        id: "m10",
        conversationId: "3",
        text: "What game should we play this Friday?",
        sentBy: "You",
        avatarUrl: "https://randomuser.me/api/portraits/men/10.jpg",
        time: "11:00 AM",
        isMe: true,
      },
      {
        id: "m11",
        conversationId: "3",
        text: "How about Catan? We haven't played in ages",
        sentBy: "Bob Johnson",
        avatarUrl: "https://randomuser.me/api/portraits/men/3.jpg",
        time: "11:30 AM",
        isMe: false,
      },
      {
        id: "m12",
        conversationId: "3",
        text: "I'll bring Catan this time",
        sentBy: "Bob Johnson",
        avatarUrl: "https://randomuser.me/api/portraits/men/3.jpg",
        time: "12:00 PM",
        isMe: false,
      },
    ],
  };

  return allMessages[conversationId] || [];
};

export default getMessages;
