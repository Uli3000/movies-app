import { movieApi } from "@/core/api/movie-api";
import { Cast, MovieDBCreditsResponse } from "@/infrastructure/interfaces/movie-cast";
import { CastMapper } from "@/infrastructure/mappers/cast.mapper";

export const  getMovieCastActor = async (movieId: number) : Promise<Cast[]> => {
    try{
        const { data } = await movieApi.get<MovieDBCreditsResponse>(`/${movieId}/credits`);

        const casts : Cast[] = data.cast.map(actor => CastMapper.fromMovieDBCastToEntity(actor))

        return casts;
        
    }catch(error){
        console.log(error);
        throw 'Cannot load now playing movies';
    }
}