import axios from 'axios'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import Card from '../components/Card'
import type { TMDBDetails } from './DetailsPage'

const SearchPage = () => {
  const location = useLocation()
  const [data,setData] = useState<TMDBDetails[]>()
  console.log("SearchPage", data);
  const [page,setPage] = useState(1)
  const navigate = useNavigate()

  const query = location?.search?.slice(3)

  const fetchData = async()=>{
    try {
        const response = await axios.get(`search/multi`,{
          params : {
            query :location?.search?.slice(3),
            page : page
          }
        })
        setData((prev)=>{
          if (prev) return[...prev, ...response.data.results]
          else return[...response.data.results]
        })
    } catch (error) {
        console.log('error',error)
    }
  }

  useEffect(()=>{
    if(query){
      setPage(1)
      setData([])
      fetchData()
    }
  },[location?.search])


  const handleScroll = ()=>{
    if((window.innerHeight + window.scrollY ) >= document.body.offsetHeight){
      setPage(preve => preve + 1)
    }
  }

  useEffect(()=>{
    if(query){
      fetchData()
    }
  },[page])

  useEffect(()=>{
    window.addEventListener('scroll',handleScroll)
  },[])

  return (
    <div className="py-16 bg-linear-to-b from-neutral-950 via-neutral-900 to-black min-h-screen">
      <div className="lg:hidden sticky top-[70px] z-30 mx-3 my-2">
        <div className="relative">
          <input
            type="text"
            placeholder="Search here..."
            onChange={(e)=> navigate(`/search?q=${e.target.value}`)}
            value={query?.split("%20")?.join(" ")}
            className="w-full rounded-full bg-white px-5 py-2 pr-10 text-base text-neutral-900 shadow outline-none"
          />
        </div>
      </div>

      <div className="container mx-auto px-3">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-xl lg:text-2xl font-bold tracking-wide text-white">
            Search <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-400 to-red-500">Results</span>
          </h3>
          <div className="hidden lg:flex items-center gap-2 text-sm text-neutral-300">
            <span className="h-2 w-2 rounded-full bg-orange-500/80" />
            <span>{data?.length ?? 0} items</span>
          </div>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,230px)] gap-6 justify-center lg:justify-start">
          {data?.map((searchData, idx)=>(
            <Card
              data={searchData}
              key={searchData.id+"search"}
              media_type={searchData.media_type}
              trending={false}
              index={idx}
            />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <div className="h-px w-full max-w-3xl bg-linear-to-r from-transparent via-white/10 to-transparent" />
        </div>
      </div>
    </div>
  )
}

export default SearchPage


