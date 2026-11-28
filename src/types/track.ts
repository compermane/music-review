export interface Track {
  id: number;
  title: string;
  duration: number;
  explicit: boolean;
  artist: {
    id: number;
    name: string;
    picture: string | null;
  };
  album: {
    id: number;
    title: string;
    cover: string | null;
  };
}
