import { useSelector } from "react-redux";
import { useParams } from "react-router";
import type { RootState } from "../store/store";
import useFetchDetails from "../hooks/use-fetch-details";
import useFetch from "../hooks/use-fetch";
import { useState } from "react";
import VideoPlay from "../components/VideoPlay";
import HorizontalScollCard from "../components/HorizontalScollCard";
import Divider from "../components/Divider";
import moment from "moment";

export interface Genre {
  id: number;
  name: string;
}

export interface CreatedBy {
  id: number;
  credit_id: string;
  name: string;
  original_name: string;
  gender?: number | null;
  profile_path?: string | null;
}

export interface LastEpisodeToAir {
  air_date?: string | null;
  episode_number?: number;
  episode_type?: string | null;
  id: number;
  name?: string | null;
  overview?: string | null;
  production_code?: string | null;
  runtime?: number | null;
  season_number?: number;
  show_id?: number | null;
  still_path?: string | null;
  vote_average?: number;
  vote_count?: number;
}

export interface Network {
  id: number;
  name: string;
  logo_path?: string | null;
  origin_country?: string;
}

export interface ProductionCompany {
  id: number;
  name: string;
  logo_path?: string | null;
  origin_country?: string;
}

export interface ProductionCountry {
  iso_3166_1: string;
  name: string;
}

export interface Season {
  air_date?: string | null;
  episode_count?: number;
  id: number;
  name?: string | null;
  overview?: string | null;
  poster_path?: string | null;
  season_number?: number;
  vote_average?: number;
}

export interface SpokenLanguage {
  english_name?: string;
  iso_639_1?: string;
  name?: string;
}

export interface CastMember {
  adult?: boolean;
  cast_id?: number;
  character?: string;
  credit_id: string;
  gender?: number | null;
  id: number;
  known_for_department?: string;
  name: string;
  order?: number;
  profile_path?: string | null;
}

export interface CrewMember {
  credit_id: string;
  department?: string;
  gender?: number | null;
  id: number;
  job?: string;
  name: string;
  profile_path?: string | null;
}

export interface CreditsResponse {
  id: number;
  cast: CastMember[];
  crew: CrewMember[];
}

export interface ItemSummary {
  id: number;
  title?: string;
  name?: string;
  original_title?: string;
  original_name?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  overview?: string | null;
  media_type?: "movie" | "tv" | string;
  release_date?: string | null;
  first_air_date?: string | null;
  vote_average?: number;
  vote_count?: number;
  popularity?: number;
}

export interface PagedResponse<T = ItemSummary> {
  page: number;
  results: T[];
  total_pages?: number;
  total_results?: number;
}

export interface Cast {
  adult: boolean;
  character: string;
  credit_id: string;
  gender: number;
  id: number;
  known_for_department: string;
  name: string;
  order: number;
  original_name: string;
  popularity: number;
  profile_path: string;
  job?: string;
}

export interface TMDBMovieDetails {
  adult?: boolean;
  backdrop_path?: string | null;
  belongs_to_collection?: null | object;
  budget?: number;
  genres?: Genre[];
  homepage?: string | null;
  id?: number;
  imdb_id?: string | null;
  original_language?: string;
  original_title?: string;
  overview?: string | null;
  popularity?: number;
  poster_path?: string | null;
  production_companies?: ProductionCompany[];
  production_countries?: ProductionCountry[];
  release_date?: string; // YYYY-MM-DD
  revenue?: number;
  runtime?: number | null;
  spoken_languages: SpokenLanguage[];
  status?: string;
  tagline?: string | null;
  title?: string;
  video?: boolean;
  vote_average?: number;
  vote_count?: number;
  cast?: Cast[];
  crew?: Cast[];
  media_type?: string;
}

interface TMDBVideo {
  id: string;
  iso_639_1: string;
  iso_3166_1: string;
  key: string | undefined;
  name: string;
  site: string;
  size: number;
  type: string;
}

export interface TMDBTVDetails {
  title?: string;
  backdrop_path?: string | null;
  created_by?: CreatedBy[];
  episode_run_time?: number[];
  first_air_date?: string;
  genres?: Genre[];
  homepage?: string | null;
  id?: number | string;
  in_production?: boolean;
  languages?: string[];
  last_air_date?: string;
  last_episode_to_air?: LastEpisodeToAir | null;
  name?: string;
  networks?: Network[];
  next_episode_to_air?: LastEpisodeToAir | null;
  number_of_episodes?: number;
  number_of_seasons?: number;
  origin_country?: string[];
  original_language?: string;
  original_name?: string;
  overview?: string | null;
  popularity?: number;
  poster_path?: string | null;
  production_companies?: ProductionCompany[];
  production_countries?: ProductionCountry[];
  seasons?: Season[];
  spoken_languages?: SpokenLanguage[];
  status?: string;
  tagline?: string | null;
  type?: string;
  vote_average?: number;
  vote_count?: number;
  results?: TMDBVideo[] | undefined;
}

export type TMDBDetails = TMDBMovieDetails & TMDBTVDetails;

const DetailsPage = () => {
  const params = useParams();
  const imageURL = useSelector((state: RootState) => state.movie.imageURL);

  const { data } = useFetchDetails(`/${params?.explore}/${params?.id}`);
  console.log("data_params", data);

  const { data: castData } = useFetchDetails(
    `/${params?.explore}/${params?.id}/credits`
  );
  console.log("castData", castData);

  const { data: similarData } = useFetch(
    `/${params?.explore}/${params?.id}/similar`
  );
  console.log("similarData", similarData);
  const { data: recommendationData } = useFetch(
    `/${params?.explore}/${params?.id}/recommendations`
  );

  const [playVideo, setPlayVideo] = useState(false);
  const [playVideoId, setPlayeVideoId] = useState<TMDBDetails>();

  const handlePlayVideo = (data: TMDBDetails) => {
    setPlayeVideoId(data);
    setPlayVideo(true);
  };

  // console.log("VideoData", playVideoId?.results[0]);

  const totalMinutes = Number(
    (data?.runtime as number | undefined) ??
      (data?.episode_run_time?.[0] as number | undefined) ??
      0
  );
  const durationH = Math.floor(totalMinutes / 60);
  const durationM = totalMinutes % 60;

  const writer =
    castData?.crew
      ?.filter?.((el) => el?.job === "Writer")
      ?.map?.((el) => el?.name)
      ?.join(", ") ?? "—";

  const director =
    castData?.crew?.find?.((c) => c?.job === "Director")?.name ?? "—";

  const releaseDate = data?.release_date || data?.first_air_date || "";
  const releaseDateText = releaseDate
    ? moment(releaseDate).format("MMMM Do YYYY")
    : "—";

  return (
    <div>
      <div className="relative hidden h-[280px] w-full lg:block">
        {data?.backdrop_path ? (
          <img
            src={imageURL + data?.backdrop_path}
            className="h-full w-full object-cover"
            alt={data?.title || data?.name || "backdrop"}
          />
        ) : (
          <div className="h-full w-full bg-neutral-900" />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-r from-black/60 via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-3 py-16 lg:py-0">
        <div className="flex flex-col gap-6 lg:-mt-24 lg:flex-row lg:gap-10">
          <div className="relative mx-auto w-fit min-w-60 lg:mx-0">
            {data?.poster_path ? (
              <img
                src={imageURL + data?.poster_path}
                className="h-80 w-60 rounded-xl object-cover shadow-2xl ring-1 ring-white/10"
                alt={data?.title || data?.name || "poster"}
              />
            ) : (
              <div className="h-80 w-60 rounded-xl bg-neutral-800/70 ring-1 ring-white/10" />
            )}
            <button
              onClick={() => data?handlePlayVideo(data):true}
              className="mt-4 w-full rounded-full bg-linear-to-r from-red-600 to-orange-500 px-5 py-2 text-center text-sm font-semibold text-white shadow transition hover:brightness-110 active:scale-95"
            >
              Play Now
            </button>
          </div>

          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white lg:text-4xl">
              {data?.title || data?.name || "—"}
            </h2>
            <p className="mt-1 text-sm text-neutral-300">
              {data?.tagline || ""}
            </p>

            <Divider />

            <div className="flex flex-wrap items-center gap-2 pt-5">
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white">
                Rating: {Number(data?.vote_average ?? 0).toFixed(1)}+
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white">
                Views: {Number(data?.vote_count ?? 0)}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white">
                Duration: {durationH}h {durationM}m
              </span>
            </div>

            <Divider />

            <div>
              <h3 className="mb-2 text-xl font-bold text-white">Overview</h3>
              <p className="text-neutral-200/90">{data?.overview || "—"}</p>

              <Divider />

              <div className="my-3 flex flex-wrap items-center gap-3 text-sm text-neutral-300">
                <span className="rounded-md bg-white/5 px-2 py-1">
                  Status:{" "}
                  <span className="text-white">{data?.status ?? "—"}</span>
                </span>
                <span className="rounded-md bg-white/5 px-2 py-1">
                  Release: <span className="text-white">{releaseDateText}</span>
                </span>
                <span className="rounded-md bg-white/5 px-2 py-1">
                  Revenue:{" "}
                  <span className="text-white">
                    {Number(data?.revenue ?? 0)}
                  </span>
                </span>
              </div>

              <Divider />
            </div>

            <div className="space-y-2">
              <p className="text-neutral-200">
                <span className="text-white">Director</span>: {director}
              </p>

              <Divider />

              <p className="text-neutral-200">
                <span className="text-white">Writer</span>: {writer}
              </p>
            </div>

            <Divider />

            <h2 className="text-lg font-bold">Cast :</h2>
            <div className="my-4 grid grid-cols-[repeat(auto-fit,96px)] gap-5">
              {castData?.cast
                ?.filter?.((el) => el?.profile_path)
                ?.map?.((starCast, index) => {
                  return (
                    <div key={(starCast?.id ?? index) + "cast"}>
                      <div className="overflow-hidden rounded-full ring-1 ring-white/10 shadow">
                        <img
                          src={imageURL + starCast?.profile_path}
                          className="h-24 w-24 object-cover transition-transform duration-300 hover:scale-105"
                          alt={starCast?.name}
                        />
                      </div>
                      <p className="mt-2 text-center text-sm font-medium text-neutral-300 line-clamp-2">
                        {starCast?.name}
                      </p>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-3">
        <HorizontalScollCard
          data={similarData ?? []}
          heading={"Similar " + (params?.explore ?? "")}
          media_type={params?.explore}
          trending={false}
        />
        <HorizontalScollCard
          data={recommendationData ?? []}
          heading={"Recommendation " + (params?.explore ?? "")}
          media_type={params?.explore}
          trending={false}
        />
      </div>

      {playVideo && (
        <VideoPlay
          data={playVideoId}
          close={() => setPlayVideo(false)}
          media_type={params?.explore}
        />
      )}
    </div>
  );
};

export default DetailsPage;
