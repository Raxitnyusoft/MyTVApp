import React, { useState } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
  Text,
  ScrollView,
  Linking,
} from 'react-native';
import {
  amazonPrimeVideo,
  DataType,
  hboMaxMovies,
  huluShows,
  movies,
  recommended,
  topPicks,
} from './data/movies';
import { SafeAreaView } from 'react-native-safe-area-context';

const MovieCard = ({
  item,
  isFocused,
  setFocusedId,
}: {
  item: DataType;
  isFocused: boolean;
  setFocusedId: (id: string) => void;
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.imageContainer,
        isFocused && styles.focusedContainer,
        isFocused ? styles.focusedImage : styles.dimmedImage,
      ]}
      focusable
      activeOpacity={1}
      hasTVPreferredFocus={item.id === 'movie1'}
      onPress={() => {
        Linking.openURL(item.link);
      }}
      onFocus={() => setFocusedId(item.id)}
    >
      <Image style={[styles.image]} source={{ uri: item.poster }} />
      <View style={!isFocused && styles.overlay} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.details} numberOfLines={2}>
          {item.details}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const Row = ({ title, data, focusedId, setFocusedId }: any) => (
  <View style={styles.mb35}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <FlatList
      data={data}
      horizontal
      renderItem={({ item }: { item: DataType }) => (
        <MovieCard
          item={item}
          isFocused={focusedId === item.id}
          setFocusedId={setFocusedId}
        />
      )}
      keyExtractor={item => item.id}
      showsHorizontalScrollIndicator={false}
      onFocus={(e: any) => setFocusedId(e.target)}
    />
  </View>
);

const App = () => {
  const [focusedId, setFocusedId] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.pageContainer}>
      <ScrollView>
        <View style={styles.navbar}>
          <Text style={styles.logo}>🎬 MyTV</Text>
        </View>
        <Row
          title="🔥 Trending Now"
          data={movies}
          focusedId={focusedId}
          setFocusedId={setFocusedId}
        />
        <Row
          title="🎬 Recommended For You"
          data={recommended}
          focusedId={focusedId}
          setFocusedId={setFocusedId}
        />
        <Row
          title="🔥 Netflix Top Picks"
          data={topPicks}
          focusedId={focusedId}
          setFocusedId={setFocusedId}
        />
        <Row
          title="🎥 Prime Video: Top-Rated on IMDb"
          data={amazonPrimeVideo}
          focusedId={focusedId}
          setFocusedId={setFocusedId}
        />
        <Row
          title="⭐ HBO Max Fan Favorites"
          data={hboMaxMovies}
          focusedId={focusedId}
          setFocusedId={setFocusedId}
        />
        <Row
          title="🍿 Hulu Fan Favorites"
          data={huluShows}
          focusedId={focusedId}
          setFocusedId={setFocusedId}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  pageContainer: {
    flex: 1,
    backgroundColor: '#000',
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  navbar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  logo: {
    color: '#e50914',
    fontSize: 28,
    fontWeight: 'bold',
    marginRight: 30,
  },
  navLinks: {
    flexDirection: 'row',
  },
  navLink: {
    color: '#fff',
    fontSize: 18,
    marginRight: 25,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15,
    marginTop: 10,
  },
  imageContainer: {
    width: 300,
    height: 450,
    marginRight: 25,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#111',
  },
  image: {
    height: '100%',
    width: '100%',
    resizeMode: 'cover',
    borderRadius: 12,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  focusedContainer: {
    transform: [{ scale: 1.08 }],
    borderWidth: 3,
    borderColor: '#e50914',
  },
  focusedImage: {
    opacity: 1,
    transform: [{ scale: 1.08 }],
    borderWidth: 3,
    borderColor: '#e50914',
  },
  textContainer: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    right: 10,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  details: {
    color: '#ddd',
    fontSize: 14,
    marginTop: 3,
  },
  mb35: { marginBottom: 35 },
  dimmedImage: {
    opacity: 0.5,
  },
});

export default App;
