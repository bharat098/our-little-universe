export interface MediaFile {
  id: string
  filename: string
  path: string
  url: string
  thumbnailUrl: string
  type: 'image' | 'video'
  month: string
  monthNumber: number
  collection?: string | null
  alt: string
}

export interface CollectionData {
  name: string
  media: MediaFile[]
  specialType?: string | null
}

export interface MonthData {
  name: string
  number: number
  collections: CollectionData[]
  media: MediaFile[]
  hasMedia: boolean
}

export interface MediaManifest {
  generated: string
  months: MonthData[]
  totalImages: number
  totalVideos: number
}
