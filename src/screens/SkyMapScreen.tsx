import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming,
  interpolate
} from 'react-native-reanimated';
import Svg, { Circle, Line, G, Text as SvgText } from 'react-native-svg';

const SkyMapScreen: React.FC = () => {
  const mapAnimation = useSharedValue(0);

  React.useEffect(() => {
    mapAnimation.value = withRepeat(
      withTiming(1, { duration: 20000 }),
      -1,
      true
    );
  }, []);

  const mapStyle = useAnimatedStyle(() => {
    const rotate = interpolate(mapAnimation.value, [0, 1], [0, 360]);
    return {
      transform: [{ rotate: `${rotate}deg` }],
    };
  });

  // Sample constellation data for the sky map
  const constellations = [
    {
      id: 'ursa_major',
      name: 'Ursa Major',
      stars: [
        { x: 50, y: 30, name: 'Dubhe' },
        { x: 60, y: 35, name: 'Merak' },
        { x: 70, y: 40, name: 'Phecda' },
        { x: 80, y: 45, name: 'Megrez' },
        { x: 90, y: 50, name: 'Alioth' },
        { x: 100, y: 55, name: 'Mizar' },
        { x: 110, y: 60, name: 'Alkaid' },
      ],
      lines: [
        { from: 0, to: 1 },
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 3, to: 4 },
        { from: 4, to: 5 },
        { from: 5, to: 6 },
      ],
    },
    {
      id: 'cassiopeia',
      name: 'Cassiopeia',
      stars: [
        { x: 30, y: 70, name: 'Schedar' },
        { x: 40, y: 75, name: 'Caph' },
        { x: 50, y: 80, name: 'Gamma Cas' },
        { x: 60, y: 75, name: 'Segin' },
        { x: 70, y: 70, name: 'Achird' },
      ],
      lines: [
        { from: 0, to: 1 },
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 3, to: 4 },
      ],
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <LinearGradient
          colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
          style={styles.headerBackground}
        >
          <Text style={styles.headerTitle}>Sky Map</Text>
          <Text style={styles.headerSubtitle}>Interactive Star Chart</Text>
        </LinearGradient>
      </View>

      {/* Sky Map Container */}
      <View style={styles.mapContainer}>
        <Animated.View style={[styles.mapWrapper, mapStyle]}>
          <Svg width="100%" height="100%" style={styles.mapSvg}>
            <G>
              {/* Background Stars */}
              {Array.from({ length: 200 }).map((_, index) => (
                <Circle
                  key={`bg-star-${index}`}
                  cx={Math.random() * 100}
                  cy={Math.random() * 100}
                  r={Math.random() * 1.5 + 0.5}
                  fill="#FFFFFF"
                  opacity={Math.random() * 0.6 + 0.2}
                />
              ))}

              {/* Constellations */}
              {constellations.map((constellation) => (
                <G key={constellation.id}>
                  {/* Constellation Lines */}
                  {constellation.lines.map((line, index) => (
                    <Line
                      key={`line-${constellation.id}-${index}`}
                      x1={constellation.stars[line.from].x}
                      y1={constellation.stars[line.from].y}
                      x2={constellation.stars[line.to].x}
                      y2={constellation.stars[line.to].y}
                      stroke="#00B4FF"
                      strokeWidth="1"
                      strokeOpacity="0.6"
                      strokeDasharray="3,3"
                    />
                  ))}

                  {/* Constellation Stars */}
                  {constellation.stars.map((star, index) => (
                    <G key={`star-${constellation.id}-${index}`}>
                      <Circle
                        cx={star.x}
                        cy={star.y}
                        r="2"
                        fill="#FFFFFF"
                        opacity="0.9"
                      />
                      <SvgText
                        x={star.x + 5}
                        y={star.y - 5}
                        fontSize="8"
                        fill="#FFFFFF"
                        opacity="0.7"
                      >
                        {star.name}
                      </SvgText>
                    </G>
                  ))}
                </G>
              ))}
            </G>
          </Svg>
        </Animated.View>
      </View>

      {/* Constellation Legend */}
      <ScrollView style={styles.legendContainer} showsVerticalScrollIndicator={false}>
        <Text style={styles.legendTitle}>Visible Constellations</Text>
        {constellations.map((constellation) => (
          <TouchableOpacity
            key={constellation.id}
            style={styles.legendItem}
            activeOpacity={0.7}
          >
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
              style={styles.legendBackground}
            >
              <View style={styles.legendContent}>
                <View style={styles.legendIcon}>
                  <Ionicons name="star" size={16} color="#00B4FF" />
                </View>
                <View style={styles.legendText}>
                  <Text style={styles.constellationName}>{constellation.name}</Text>
                  <Text style={styles.starCount}>
                    {constellation.stars.length} stars
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#FFFFFF" />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}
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
  mapContainer: {
    flex: 1,
    marginHorizontal: 20,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  mapWrapper: {
    flex: 1,
    padding: 20,
  },
  mapSvg: {
    flex: 1,
  },
  legendContainer: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  legendTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    fontFamily: 'System',
    marginBottom: 15,
    marginTop: 20,
  },
  legendItem: {
    marginBottom: 10,
  },
  legendBackground: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  legendContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  legendIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(0, 180, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  legendText: {
    flex: 1,
  },
  constellationName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'System',
    marginBottom: 2,
  },
  starCount: {
    color: '#B0B0B0',
    fontSize: 12,
    fontWeight: '400',
    fontFamily: 'System',
  },
});

export default SkyMapScreen; 