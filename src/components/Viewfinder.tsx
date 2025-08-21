import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming,
  interpolate
} from 'react-native-reanimated';
import Svg, { Circle, Line, G } from 'react-native-svg';

const { width: screenWidth } = Dimensions.get('window');
const viewfinderSize = screenWidth * 0.8;

interface Star {
  id: string;
  x: number;
  y: number;
  brightness: number;
}

interface Constellation {
  id: string;
  name: string;
  stars: string[];
  lines: { from: string; to: string }[];
}

const Viewfinder: React.FC = () => {
  const pulseAnimation = useSharedValue(0);
  const scanAnimation = useSharedValue(0);

  // Sample constellation data
  const stars: Star[] = [
    { id: '1', x: 100, y: 80, brightness: 0.9 },
    { id: '2', x: 150, y: 120, brightness: 0.7 },
    { id: '3', x: 200, y: 90, brightness: 0.8 },
    { id: '4', x: 180, y: 150, brightness: 0.6 },
    { id: '5', x: 120, y: 180, brightness: 0.9 },
    { id: '6', x: 80, y: 140, brightness: 0.5 },
  ];

  const constellation: Constellation = {
    id: 'ursa_major',
    name: 'Ursa Major',
    stars: ['1', '2', '3', '4', '5', '6'],
    lines: [
      { from: '1', to: '2' },
      { from: '2', to: '3' },
      { from: '3', to: '4' },
      { from: '4', to: '5' },
      { from: '5', to: '6' },
      { from: '6', to: '1' },
    ],
  };

  React.useEffect(() => {
    pulseAnimation.value = withRepeat(
      withTiming(1, { duration: 2000 }),
      -1,
      true
    );
    
    scanAnimation.value = withRepeat(
      withTiming(1, { duration: 3000 }),
      -1,
      true
    );
  }, []);

  const pulseStyle = useAnimatedStyle(() => {
    const scale = interpolate(pulseAnimation.value, [0, 1], [1, 1.05]);
    const opacity = interpolate(pulseAnimation.value, [0, 0.5, 1], [0.3, 0.6, 0.3]);
    return {
      transform: [{ scale }],
      opacity,
    };
  });

  const scanStyle = useAnimatedStyle(() => {
    const translateY = interpolate(scanAnimation.value, [0, 1], [0, viewfinderSize]);
    return {
      transform: [{ translateY }],
    };
  });

  const getStarPosition = (starId: string) => {
    return stars.find(star => star.id === starId);
  };

  return (
    <View style={styles.container}>
      {/* Outer Ring */}
      <Animated.View style={[styles.outerRing, pulseStyle]}>
        <LinearGradient
          colors={['rgba(0, 180, 255, 0.3)', 'rgba(76, 0, 255, 0.1)', 'rgba(0, 180, 255, 0.3)']}
          style={styles.outerGradient}
        />
      </Animated.View>

      {/* Viewfinder Circle */}
      <View style={styles.viewfinder}>
        <LinearGradient
          colors={['rgba(0, 0, 0, 0.8)', 'rgba(0, 0, 0, 0.9)']}
          style={styles.viewfinderBackground}
        />
        
        {/* Scan Line */}
        <Animated.View style={[styles.scanLine, scanStyle]}>
          <LinearGradient
            colors={['transparent', 'rgba(0, 180, 255, 0.3)', 'transparent']}
            style={styles.scanGradient}
          />
        </Animated.View>

        {/* Constellation SVG */}
        <Svg width={viewfinderSize} height={viewfinderSize} style={styles.svg}>
          <G>
            {/* Constellation Lines */}
            {constellation.lines.map((line, index) => {
              const fromStar = getStarPosition(line.from);
              const toStar = getStarPosition(line.to);
              
              if (!fromStar || !toStar) return null;
              
              return (
                <Line
                  key={`line-${index}`}
                  x1={fromStar.x}
                  y1={fromStar.y}
                  x2={toStar.x}
                  y2={toStar.y}
                  stroke="#00B4FF"
                  strokeWidth="1.5"
                  strokeOpacity="0.8"
                  strokeDasharray="5,5"
                />
              );
            })}
            
            {/* Stars */}
            {stars.map((star) => (
              <Circle
                key={star.id}
                cx={star.x}
                cy={star.y}
                r={star.brightness * 3}
                fill="#FFFFFF"
                opacity={star.brightness}
              />
            ))}
          </G>
        </Svg>

        {/* Constellation Name */}
        <View style={styles.constellationName}>
          <LinearGradient
            colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
            style={styles.nameBackground}
          >
            <Animated.Text style={styles.nameText}>
              {constellation.name}
            </Animated.Text>
          </LinearGradient>
        </View>
      </View>

      {/* Inner Ring */}
      <View style={styles.innerRing}>
        <LinearGradient
          colors={['rgba(0, 180, 255, 0.2)', 'transparent', 'rgba(0, 180, 255, 0.2)']}
          style={styles.innerGradient}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  outerRing: {
    width: viewfinderSize + 20,
    height: viewfinderSize + 20,
    borderRadius: (viewfinderSize + 20) / 2,
    position: 'absolute',
  },
  outerGradient: {
    flex: 1,
    borderRadius: (viewfinderSize + 20) / 2,
  },
  viewfinder: {
    width: viewfinderSize,
    height: viewfinderSize,
    borderRadius: viewfinderSize / 2,
    overflow: 'hidden',
    position: 'relative',
  },
  viewfinderBackground: {
    flex: 1,
    borderRadius: viewfinderSize / 2,
  },
  scanLine: {
    position: 'absolute',
    width: '100%',
    height: 2,
    left: 0,
  },
  scanGradient: {
    flex: 1,
  },
  svg: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  constellationName: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    alignItems: 'center',
  },
  nameBackground: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  nameText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'System',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  innerRing: {
    width: viewfinderSize - 40,
    height: viewfinderSize - 40,
    borderRadius: (viewfinderSize - 40) / 2,
    position: 'absolute',
  },
  innerGradient: {
    flex: 1,
    borderRadius: (viewfinderSize - 40) / 2,
  },
});

export default Viewfinder; 