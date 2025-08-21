import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  withRepeat,
  withTiming,
  interpolate
} from 'react-native-reanimated';

const CollectionsScreen: React.FC = () => {
  const [selectedTab, setSelectedTab] = React.useState('discoveries');
  const pulseAnimation = useSharedValue(0);

  React.useEffect(() => {
    pulseAnimation.value = withRepeat(
      withTiming(1, { duration: 3000 }),
      -1,
      true
    );
  }, []);

  const pulseStyle = useAnimatedStyle(() => {
    const opacity = interpolate(pulseAnimation.value, [0, 0.5, 1], [0.3, 0.7, 0.3]);
    return {
      opacity,
    };
  });

  // Sample collection data
  const discoveries = [
    {
      id: '1',
      name: 'Ursa Major',
      date: '2024-01-15',
      location: 'Northern Hemisphere',
      image: 'https://via.placeholder.com/150x150/1E3A8A/FFFFFF?text=UM',
      stars: 7,
      brightness: 'High',
    },
    {
      id: '2',
      name: 'Cassiopeia',
      date: '2024-01-10',
      location: 'Northern Hemisphere',
      image: 'https://via.placeholder.com/150x150/3B82F6/FFFFFF?text=CA',
      stars: 5,
      brightness: 'Medium',
    },
    {
      id: '3',
      name: 'Orion',
      date: '2024-01-05',
      location: 'Equatorial',
      image: 'https://via.placeholder.com/150x150/8B5CF6/FFFFFF?text=OR',
      stars: 8,
      brightness: 'Very High',
    },
  ];

  const favorites = [
    {
      id: '1',
      name: 'Pleiades',
      date: '2024-01-20',
      location: 'Northern Hemisphere',
      image: 'https://via.placeholder.com/150x150/00B4FF/FFFFFF?text=PL',
      stars: 9,
      brightness: 'Very High',
    },
  ];

  const renderCollectionItem = (item: any) => (
    <TouchableOpacity
      key={item.id}
      style={styles.collectionItem}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
        style={styles.itemBackground}
      >
        <View style={styles.itemContent}>
          <View style={styles.itemImage}>
            <LinearGradient
              colors={['#1E3A8A', '#3B82F6', '#8B5CF6']}
              style={styles.imageGradient}
            >
              <Text style={styles.imageText}>{item.name.substring(0, 2)}</Text>
            </LinearGradient>
          </View>
          
          <View style={styles.itemDetails}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemDate}>{item.date}</Text>
            <Text style={styles.itemLocation}>{item.location}</Text>
            
            <View style={styles.itemStats}>
              <View style={styles.statItem}>
                <Ionicons name="star" size={12} color="#00B4FF" />
                <Text style={styles.statText}>{item.stars} stars</Text>
              </View>
              <View style={styles.statItem}>
                <Ionicons name="sunny" size={12} color="#FFD700" />
                <Text style={styles.statText}>{item.brightness}</Text>
              </View>
            </View>
          </View>
          
          <TouchableOpacity style={styles.itemAction}>
            <Ionicons name="chevron-forward" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <LinearGradient
          colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
          style={styles.headerBackground}
        >
          <Text style={styles.headerTitle}>Collections</Text>
          <Text style={styles.headerSubtitle}>Your Star Discoveries</Text>
        </LinearGradient>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'discoveries' && styles.activeTab]}
          onPress={() => setSelectedTab('discoveries')}
        >
          <LinearGradient
            colors={
              selectedTab === 'discoveries'
                ? ['rgba(0, 180, 255, 0.3)', 'rgba(76, 0, 255, 0.1)']
                : ['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']
            }
            style={styles.tabBackground}
          >
            <Ionicons 
              name="telescope" 
              size={20} 
              color={selectedTab === 'discoveries' ? '#00B4FF' : '#FFFFFF'} 
            />
            <Text style={[
              styles.tabText,
              selectedTab === 'discoveries' && styles.activeTabText
            ]}>
              Discoveries
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, selectedTab === 'favorites' && styles.activeTab]}
          onPress={() => setSelectedTab('favorites')}
        >
          <LinearGradient
            colors={
              selectedTab === 'favorites'
                ? ['rgba(0, 180, 255, 0.3)', 'rgba(76, 0, 255, 0.1)']
                : ['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']
            }
            style={styles.tabBackground}
          >
            <Ionicons 
              name="heart" 
              size={20} 
              color={selectedTab === 'favorites' ? '#00B4FF' : '#FFFFFF'} 
            />
            <Text style={[
              styles.tabText,
              selectedTab === 'favorites' && styles.activeTabText
            ]}>
              Favorites
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Collection List */}
      <ScrollView style={styles.collectionList} showsVerticalScrollIndicator={false}>
        {selectedTab === 'discoveries' ? (
          discoveries.length > 0 ? (
            discoveries.map(renderCollectionItem)
          ) : (
            <View style={styles.emptyState}>
              <Animated.View style={[styles.emptyIcon, pulseStyle]}>
                <Ionicons name="telescope" size={60} color="#00B4FF" />
              </Animated.View>
              <Text style={styles.emptyTitle}>No Discoveries Yet</Text>
              <Text style={styles.emptySubtitle}>
                Start scanning the night sky to discover constellations
              </Text>
            </View>
          )
        ) : (
          favorites.length > 0 ? (
            favorites.map(renderCollectionItem)
          ) : (
            <View style={styles.emptyState}>
              <Animated.View style={[styles.emptyIcon, pulseStyle]}>
                <Ionicons name="heart" size={60} color="#00B4FF" />
              </Animated.View>
              <Text style={styles.emptyTitle}>No Favorites Yet</Text>
              <Text style={styles.emptySubtitle}>
                Add constellations to your favorites as you discover them
              </Text>
            </View>
          )
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 100,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  headerBackground: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
    fontFamily: 'System',
    marginBottom: 5,
  },
  headerSubtitle: {
    color: '#B0B0B0',
    fontSize: 14,
    fontWeight: '400',
    fontFamily: 'System',
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 10,
  },
  tab: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  activeTab: {
    borderWidth: 1,
    borderColor: 'rgba(0, 180, 255, 0.3)',
  },
  tabBackground: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 8,
  },
  tabText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'System',
  },
  activeTabText: {
    color: '#00B4FF',
  },
  collectionList: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  collectionItem: {
    marginBottom: 15,
  },
  itemBackground: {
    borderRadius: 15,
    overflow: 'hidden',
  },
  itemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
    overflow: 'hidden',
  },
  imageGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'System',
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    fontFamily: 'System',
    marginBottom: 4,
  },
  itemDate: {
    color: '#B0B0B0',
    fontSize: 12,
    fontWeight: '400',
    fontFamily: 'System',
    marginBottom: 2,
  },
  itemLocation: {
    color: '#B0B0B0',
    fontSize: 12,
    fontWeight: '400',
    fontFamily: 'System',
    marginBottom: 8,
  },
  itemStats: {
    flexDirection: 'row',
    gap: 15,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    color: '#B0B0B0',
    fontSize: 11,
    fontWeight: '400',
    fontFamily: 'System',
  },
  itemAction: {
    padding: 5,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    marginBottom: 20,
  },
  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
    fontFamily: 'System',
    marginBottom: 10,
  },
  emptySubtitle: {
    color: '#B0B0B0',
    fontSize: 14,
    fontWeight: '400',
    fontFamily: 'System',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});

export default CollectionsScreen; 