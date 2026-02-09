import { HangoutBoxProps } from "@/const/types";
import hangouts from "./getHangouts";
import nearbyHangouts from "./getNearbyHangouts";
import popularHangouts from "./getPopularHangouts";
import upcomingHangouts from "./getUpcomingHangouts";

const upcomingAsHangouts: HangoutBoxProps[] = upcomingHangouts.map((u) => ({
  id: u.id,
  title: u.title,
  imageUrl: u.imageUrl,
  time: u.time,
  location: u.location,
  members: u.members,
  mainMembers: [],
  interests: [],
}));

const nearbyAsHangouts: HangoutBoxProps[] = nearbyHangouts.map((n) => ({
  id: n.id,
  title: n.title,
  imageUrl: n.imageUrl,
  time: n.time,
  location: n.location,
  members: n.members,
  mainMembers: n.mainMembers,
  interests: [n.category],
}));

const allHangouts: HangoutBoxProps[] = [
  ...hangouts,
  ...popularHangouts,
  ...upcomingAsHangouts,
  ...nearbyAsHangouts,
];

export function getHangoutById(id: string): HangoutBoxProps | undefined {
  return allHangouts.find((h) => h.id === id);
}
