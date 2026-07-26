import { Formatter } from '@/config/helpers/formatter';
import { CompleteMovie } from '@/infrastructure/interfaces/movie.interface';
import { Text, View } from 'react-native';

interface Props{
    movie: CompleteMovie;
}

const MovieDescription = ({movie} : Props) => {
  return (
    <View className='mx-5 mt-2'>
      <View className='flex-row flex-wrap items-center gap-2'>
        <View className='px-2 py-1 rounded-md bg-yellow-400/70'>
          <Text className='text-xs font-bold text-black'>⭐ {movie.rating.toFixed(1)}</Text>
        </View>

        {movie.genres.map((genre) => (
          <View key={genre} className='px-3 py-1 bg-gray-200 rounded-full'>
            <Text className='text-xs font-medium text-gray-700'>{genre}</Text>
          </View>
        ))}
      </View>

      <Text className='mt-4 text-lg font-bold text-gray-900'>Sinopsis</Text>
      <Text className='mt-2 leading-5 text-gray-600'>{movie.description}</Text>

      <View className='flex-row items-center justify-between px-4 py-3 mt-4 bg-gray-50 rounded-xl'>
        <Text className='text-sm font-medium text-gray-500'>Presupuesto</Text>
        <Text className='text-lg font-bold text-gray-900'>{Formatter.currency(movie.budget)}</Text>
      </View>
    </View>
  )
}

export default MovieDescription