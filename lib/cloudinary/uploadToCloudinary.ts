import * as Crypto from "expo-crypto";
import { manipulateAsync, SaveFormat } from "expo-image-manipulator";

const CLOUD_NAME = process.env.EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME!;
const API_KEY = process.env.EXPO_PUBLIC_CLOUDINARY_API_KEY!;
const API_SECRET = process.env.EXPO_PUBLIC_CLOUDINARY_API_SECRET!;

const UPLOAD_URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

/**
 * Generate a SHA-1 signature for Cloudinary signed uploads.
 */
async function generateSignature(
    params: Record<string, string>,
): Promise<string> {
    const sortedKeys = Object.keys(params).sort();
    const stringToSign =
        sortedKeys.map((k) => `${k}=${params[k]}`).join("&") + API_SECRET;

    return await Crypto.digestStringAsync(
        Crypto.CryptoDigestAlgorithm.SHA1,
        stringToSign,
    );
}

/**
 * Compress and resize an image locally before uploading.
 * - maxWidth / maxHeight: resize to fit within these dimensions
 * - quality: JPEG quality 0–1
 */
async function compressImage(
    uri: string,
    maxWidth: number,
    maxHeight: number,
    quality: number,
): Promise<string> {
    const result = await manipulateAsync(
        uri,
        [{ resize: { width: maxWidth, height: maxHeight } }],
        { compress: quality, format: SaveFormat.JPEG },
    );
    return result.uri;
}

export interface CloudinaryUploadOptions {
    /** Local file URI (e.g. from ImagePicker) */
    uri: string;
    /** Cloudinary folder to organize images into */
    folder?: string;
    /** Max width for local resize before upload */
    maxWidth?: number;
    /** Max height for local resize before upload */
    maxHeight?: number;
    /** JPEG compression quality 0–1 (default 0.7) */
    quality?: number;
}

/**
 * Compress locally, then upload to Cloudinary using signed upload.
 * Returns the Cloudinary URL, or null on failure.
 */
export async function uploadToCloudinary(
    options: CloudinaryUploadOptions,
): Promise<string | null> {
    const {
        uri,
        folder = "general",
        maxWidth = 800,
        maxHeight = 800,
        quality = 0.7,
    } = options;

    try {
        // 1. Compress locally
        const compressedUri = await compressImage(
            uri,
            maxWidth,
            maxHeight,
            quality,
        );

        // 2. Sign the upload
        const timestamp = Math.floor(Date.now() / 1000).toString();
        const signParams: Record<string, string> = { folder, timestamp };
        const signature = await generateSignature(signParams);

        // 3. Build form data
        const formData = new FormData();
        const filename = `img_${Date.now()}.jpg`;

        formData.append("file", {
            uri: compressedUri,
            name: filename,
            type: "image/jpeg",
        } as any);
        formData.append("folder", folder);
        formData.append("timestamp", timestamp);
        formData.append("api_key", API_KEY);
        formData.append("signature", signature);

        // 4. Upload
        const response = await fetch(UPLOAD_URL, {
            method: "POST",
            body: formData,
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("Cloudinary upload failed:", errorText);
            return null;
        }

        const data = await response.json();
        return data.secure_url;
    } catch (err) {
        console.error("Cloudinary upload exception:", err);
        return null;
    }
}

/**
 * Upload a profile avatar — compressed to 400×400, 70% quality.
 */
export async function uploadAvatar(uri: string): Promise<string | null> {
    return uploadToCloudinary({
        uri,
        folder: "avatars",
        maxWidth: 400,
        maxHeight: 400,
        quality: 0.7,
    });
}

/**
 * Upload a hangout cover image — compressed to 800px wide, 70% quality.
 */
export async function uploadHangoutCover(uri: string): Promise<string | null> {
    return uploadToCloudinary({
        uri,
        folder: "hangouts",
        maxWidth: 800,
        maxHeight: 600,
        quality: 0.7,
    });
}
