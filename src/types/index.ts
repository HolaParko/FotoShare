export interface Event {
  id: string;
  slug: string;
  name: string;
  date: string;
  host_id: string;
  expires_at: string;
  status: 'active' | 'closed';
  created_at: string;
  cover_url?: string;
}

export interface Photo {
  id: string;
  event_id: string;
  url: string;
  thumbnail_url?: string;
  uploader_name?: string;
  uploaded_at: string;
  size?: number;
  type?: string;
}
