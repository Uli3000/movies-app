import MovieCast from '@/presentation/components/cast/MovieCast';
import MovieDescription from '@/presentation/components/movie/MovieDescription';
import MovieHeader from '@/presentation/components/movie/MovieHeader';
import { useMovie } from '@/presentation/hooks/useMovie';
import { useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';

const MovieScreen = () => {
    const { id } = useLocalSearchParams();

    const { movieQuery, castQuery } = useMovie(+id)

    if(movieQuery.isLoading || !movieQuery.data || !castQuery.data || castQuery.isLoading){
      return(
        <View className='flex items-center justify-center flex-1'>
          <Text className='mb-4'>Espere por favor</Text>
          <ActivityIndicator color='purple' size={30} />
        </View>
      )
    }
  return (
    <ScrollView>
      <MovieHeader 
        originalTitle={movieQuery.data.orginalTitle}
        poster={movieQuery.data.poster}
        title={movieQuery.data.title}
      />
      <MovieDescription movie={movieQuery.data}/>
      <MovieCast cast={castQuery.data}/>
    </ScrollView>
  )
}

export default MovieScreen;