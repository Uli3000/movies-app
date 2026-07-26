import MainSlideshow from '@/presentation/components/movies/MainSlideshow';
import MovieHorizontalList from '@/presentation/components/movies/MovieHorizontalList';
import { useMovies } from '@/presentation/hooks/useMovies';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const HomeScreen = () => {
  const safeArea = useSafeAreaInsets();
  const { nowPlayingQuery, popularQuery, topRatedQuery, upcomingQuery } = useMovies();

  if( nowPlayingQuery.isLoading ){
    return (
      <View className='items-center justify-center flex-1'>
        <ActivityIndicator color='purple' size={40} />
      </View>
    )
  }

  return (
    <ScrollView>
      <View className='pb-10 mt-2' style={{ paddingTop: safeArea.top }}>
        <Text className='px-4 mb-2 text-3xl font-bold'>Movies App</Text>
        {/* Carousel de imagenes */}
        <MainSlideshow movies={nowPlayingQuery.data ?? []} />

        {/* popular */}
        <MovieHorizontalList className='mb-5' title='Populares' movies={popularQuery.data ?? []} />

        <MovieHorizontalList className='mb-5' title='Mejores calificadas' movies={topRatedQuery.data?.pages.flat() ?? []} loadNextPage={ topRatedQuery.fetchNextPage } />
        <MovieHorizontalList className='mb-5' title='Proximamente' movies={upcomingQuery.data ?? []} />

      </View>
    </ScrollView>
  )
}

export default HomeScreen