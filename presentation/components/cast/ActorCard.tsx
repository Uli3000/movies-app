import { Cast } from '@/infrastructure/interfaces/movie-cast';
import { Image, Text, View } from 'react-native';

interface Props {
  actor: Cast;
}

const ActorCard = ({ actor }: Props) => {
  return (
    <View className="mx-14 w-[100px] items-center">
      <Image
        source={{ uri: actor.avatar }}
        className="w-[100px] h-[150px] rounded-2xl shadow-md"
        resizeMode="cover"
      />

      <View>
        <Text
          numberOfLines={2}
          adjustsFontSizeToFit
          className="text-lg font-bold text-center"
        >
          {actor.name}
        </Text>
        <Text className="text-xs text-center text-gray-600">{actor.character}</Text>
      </View>
    </View>
  );
};

export default ActorCard;