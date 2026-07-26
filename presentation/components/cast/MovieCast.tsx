import { Cast } from '@/infrastructure/interfaces/movie-cast'
import { useRef } from 'react'
import { Text, useWindowDimensions, View } from 'react-native'
import Carousel, { ICarouselInstance } from 'react-native-reanimated-carousel'
import ActorCard from './ActorCard'

interface Props{
    cast: Cast[]
}

const MovieCast = ({cast} : Props) => {
    const ref = useRef<ICarouselInstance>(null);
    const width = useWindowDimensions().width;
  return (
    <View className='h-[250px] w-full mb-10'> 
        <Text className='mx-5 mt-6 text-lg font-bold text-gray-900'>Reparto</Text>
      {/* <FlatList
        data={cast}
        renderItem={({item}) => <ActorCard actor={item}/>}
        keyExtractor={item => item.id.toString()}
      /> */}
      <Carousel
            ref={ref}
            data={ cast }
            renderItem={ ({item}) => <ActorCard actor={item} /> }
            width={ 200 }
            height={ 350 }
            style={{
                width: width,
                height: 350,
                justifyContent: 'center',
                alignItems: 'center',
            }}
            mode='parallax'
            modeConfig={{
                parallaxScrollingScale: 0.9,
                parallaxScrollingOffset: 70,
            }}
            defaultIndex={1}
        />
    </View>
  )
}

export default MovieCast