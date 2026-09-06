export interface Location {
  id: string;
  name: string;
  iframe_url: string;
  created_at: string;
}

export type CreateLocation = Omit<Location, 'id' | 'created_at'>;
