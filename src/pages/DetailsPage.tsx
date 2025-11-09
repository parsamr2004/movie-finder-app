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

const DetailsPage = () => {
  const params = useParams();
  const imageURL = useSelector((state: RootState) => state.movie.imageURL);

  const { data } = useFetchDetails(`/${params?.explore}/${params?.id}`);
  const { data: castData } = useFetchDetails(
    `/${params?.explore}/${params?.id}/credits`
  );
  const { data: similarData } = useFetch(
    `/${params?.explore}/${params?.id}/similar`
  );
  const { data: recommendationData } = useFetch(
    `/${params?.explore}/${params?.id}/recommendations`
  );

  const [playVideo, setPlayVideo] = useState(false);
  const [playVideoId, setPlayeVideoId] = useState("");

  const handlePlayVideo = (d: any) => {
    setPlayeVideoId(d);
    setPlayVideo(true);
  };

  const totalMinutes = Number(
    (data?.runtime as number | undefined) ??
      (data?.episode_run_time?.[0] as number | undefined) ??
      0
  );
  const durationH = Math.floor(totalMinutes / 60);
  const durationM = totalMinutes % 60;

  const writer =
    castData?.crew
      ?.filter?.((el: any) => el?.job === "Writer")
      ?.map?.((el: any) => el?.name)
      ?.join(", ") ?? "—";

  const director = castData?.crew?.find?.((c: any) => c?.job === "Director")
    ?.name ?? "—";

  const releaseDate = data?.release_date || (data as any)?.first_air_date || "";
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
              onClick={() => handlePlayVideo(data)}
              className="mt-4 w-full rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-5 py-2 text-center text-sm font-semibold text-white shadow transition hover:brightness-110 active:scale-95"
            >
              Play Now
            </button>
          </div>

          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white lg:text-4xl">
              {data?.title || data?.name || "—"}
            </h2>
            <p className="mt-1 text-sm text-neutral-300">{data?.tagline || ""}</p>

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
                  Status: <span className="text-white">{data?.status ?? "—"}</span>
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
                ?.filter?.((el: any) => el?.profile_path)
                ?.map?.((starCast: any, index: number) => {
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
        />
        <HorizontalScollCard
          data={recommendationData ?? []}
          heading={"Recommendation " + (params?.explore ?? "")}
          media_type={params?.explore}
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

