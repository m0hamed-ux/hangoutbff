import { supabase } from "../supabase";

export interface MapHangout {
    id: string;
    title: string;
    activityType: string;
    locationName: string;
    lat: number;
    lng: number;
    scheduledAt: string;
    scheduledAtFormatted: string;
    currentParticipants: number;
    maxParticipants: number;
    imageUrl: string;
    hostName: string;
    hostAvatarUrl: string;
}

/**
 * Fetch active hangouts with coordinates for the map view.
 * Uses a bounding-box filter around the user location.
 */
const getMapHangouts = async (
    userLat: number,
    userLng: number,
    radiusKm: number = 50,
): Promise<MapHangout[]> => {
    const latDelta = radiusKm / 111;
    const lngDelta = radiusKm / (111 * Math.cos((userLat * Math.PI) / 180));

    const { data, error } = await supabase
        .from("groups")
        .select(
            `
      id, title, activity_type, location_name,
      location_lat, location_lng, scheduled_at,
      current_participants, max_participants, image_url,
      host:host_id(first_name, photo_url)
    `,
        )
        .eq("status", "active")
        .gte("scheduled_at", new Date().toISOString())
        .gte("location_lat", userLat - latDelta)
        .lte("location_lat", userLat + latDelta)
        .gte("location_lng", userLng - lngDelta)
        .lte("location_lng", userLng + lngDelta)
        .order("scheduled_at", { ascending: true })
        .limit(100);

    if (error) {
        console.error("Error fetching map hangouts:", error);
        return [];
    }

    return (data ?? []).map((g: any) => ({
        id: g.id,
        title: g.title,
        activityType: g.activity_type,
        locationName: g.location_name,
        lat: Number(g.location_lat),
        lng: Number(g.location_lng),
        scheduledAt: g.scheduled_at,
        scheduledAtFormatted: new Date(g.scheduled_at).toLocaleString([], {
            dateStyle: "medium",
            timeStyle: "short",
        }),
        currentParticipants: g.current_participants ?? 0,
        maxParticipants: g.max_participants ?? 10,
        imageUrl: g.image_url ?? "",
        hostName: g.host?.first_name ?? "Unknown",
        hostAvatarUrl: g.host?.photo_url ?? "",
    }));
};

export default getMapHangouts;
