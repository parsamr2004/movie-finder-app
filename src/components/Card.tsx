import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { Link } from "react-router";
import moment from "moment";
import type { TMDBDetails } from "../pages/DetailsPage";

interface CardProps {
  data: TMDBDetails;
  trending: boolean;
  index: number;
  media_type: string | undefined;
}

const Card = ({ data, trending, index, media_type }: CardProps) => {
  const imageURL = useSelector((state: RootState) => state.movie.imageURL);
  const mediaType = data.media_type ?? media_type;

  return (
    <Link
      to={`/${mediaType}/${data.id}`}
      className="relative block h-80 w-full min-w-[230px] max-w-[230px] overflow-hidden rounded-xl bg-neutral-900/40 shadow transition-transform hover:scale-[1.02]"
    >
      {data?.poster_path ? (
        <img
          src={imageURL + data?.poster_path}
          alt={data?.title || data?.name || "poster"}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-neutral-800 text-neutral-300">
          No image found
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-black/90 to-transparent" />

      {trending && (
        <div className="absolute left-0 top-3 rounded-r-full bg-black/70 px-3 py-1 text-xs text-white">
          #{index} Trending
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 p-2">
        <div className="rounded-lg bg-black/70 p-2 text-white">
          <h2 className="line-clamp-1 text-sm font-semibold">
            {data?.title || data?.name}
          </h2>
          <div className="mt-1 flex items-center justify-between text-xs text-neutral-200">
            <p className="truncate">
              {data?.release_date ? moment(data.release_date).format("MMM D, YYYY") : "—"}
            </p>
            <span className="rounded-full bg-white/20 px-2 py-0.5">
              {Number(data?.vote_average ?? 0).toFixed(1)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Card;

