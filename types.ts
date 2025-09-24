
export enum AspectRatio {
    SQUARE = "1:1",
    WIDE = "16:9",
    TALL = "9:16",
    PHOTO = "4:3",
    PORTRAIT = "3:4",
}

export enum ImageStyle {
    PHOTOREALISTIC = "Photorealistic",
    CINEMATIC = "Cinematic",
    ANIME = "Anime",
    DIGITAL_ART = "Digital Art",
    NONE = "None",
}

export interface ImageHistoryItem {
    id: string;
    prompt: string;
    imageUrl: string;
    settings: {
        aspectRatio: AspectRatio;
        style: ImageStyle;
    };
}
