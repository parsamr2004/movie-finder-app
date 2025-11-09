import { X } from "lucide-react";
import useFetchDetails from "../hooks/use-fetch-details";
import type { TMDBDetails } from "../pages/DetailsPage";

interface VideoPlayProps {
  data: TMDBDetails | undefined;
  close: () => void;
  media_type: string | undefined;
}


const VideoPlay = ({ data, close, media_type }: VideoPlayProps) => {
  const { data: VideoData } = useFetchDetails(
    `/${media_type}/${data?.id}/videos`
  );
  
  return (
    <section className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="relative w-full max-w-5xl aspect-video overflow-hidden rounded-2xl border border-white/10 shadow-2xl bg-neutral-900">
        <button
          onClick={close}
          className="absolute -top-5 -right-5 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 active:scale-90 transition"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <iframe
          src={`https://www.youtube.com/embed/${VideoData?.results?.[0]?.key}`}
          className="h-full w-full rounded-2xl"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title="Video Player"
        />
      </div>
    </section>
  );
};

export default VideoPlay;
