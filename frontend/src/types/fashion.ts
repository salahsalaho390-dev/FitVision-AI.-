export interface TryOnRequest {
  userImage: File;
  clothingImage: File;
  clothingType: 'shirt' | 'pants' | 'jacket' | 'shoes' | 'dress';
}

export interface TryOnResult {
  id: string;
  originalImage: string;
  resultImage: string;
  clothingType: string;
  createdAt: string;
  likes: number;
  shares: number;
}

export interface FashionReel {
  id: string;
  videoUrl: string;
  thumbnail: string;
  outfit: string;
  createdAt: string;
  likes: number;
  comments: number;
}
