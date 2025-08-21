import React from 'react';
import { View, StyleSheet, Dimensions, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming,
  interpolate
} from 'react-native-reanimated';
import Viewfinder from '../components/Viewfinder';
import ActionButtons from '../components/ActionButtons';

const { height: screenHeight } = Dimensions.get('window');

const HomeScreen: React.FC = () => {
  const backgroundAnimation = useSharedValue(0);

  React.useEffect(() => {
    backgroundAnimation.value = withRepeat(
      withTiming(1, { duration: 15000 }),
      -1,
      true
    );
  }, []);

  const backgroundStyle = useAnimatedStyle(() => {
    const translateX = interpolate(backgroundAnimation.value, [0, 1], [0, 100]);
    const translateY = interpolate(backgroundAnimation.value, [0, 1], [0, 50]);
    return {
      transform: [{ translateX }, { translateY }],
    };
  });

  const handleScan = () => {
    Alert.alert(
      'Star Gazer',
      'Camera scanning initiated. Point your device at the night sky to identify constellations.',
      [{ text: 'OK', style: 'default' }]
    );
  };

  const handleUpload = () => {
    Alert.alert(
      'Star Gazer',
      'Image upload feature. Select a photo of the night sky to analyze.',
      [{ text: 'OK', style: 'default' }]
    );
  };

  return (
    <View style={styles.container}>
      {/* Animated Background Elements */}
      <Animated.View style={[styles.backgroundElement, backgroundStyle]}>
        <LinearGradient
          colors={['rgba(76, 0, 255, 0.05)', 'transparent', 'rgba(0, 150, 255, 0.05)']}
          style={styles.backgroundGradient}
        />
      </Animated.View>

      {/* Main Content */}
      <View style={styles.content}>
        {/* Top Section - App Title */}
        <View style={styles.titleSection}>
          <LinearGradient
            colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
            style={styles.titleBackground}
          >
            <Animated.Text style={styles.appTitle}>Star Gazer</Animated.Text>
            <Animated.Text style={styles.appSubtitle}>
              AI Constellation Identifier
            </Animated.Text>
          </LinearGradient>
        </View>

        {/* Center Section - Viewfinder */}
        <View style={styles.viewfinderSection}>
          <Viewfinder />
        </View>

        {/* Bottom Section - Action Buttons */}
        <View style={styles.actionSection}>
          <ActionButtons onScan={handleScan} onUpload={handleUpload} />
        </View>
      </View>

      {/* Ambient Light Effects */}
      <View style={styles.ambientLights}>
        {Array.from({ length: 5 }).map((_, index) => (
          <View
            key={index}
            style={[
              styles.ambientLight,
              {
                left: `${20 + index * 15}%`,
                top: `${30 + (index % 2) * 20}%`,
                opacity: 0.1 + (index * 0.05),
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  backgroundElement: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    top: -100,
    right: -100,
  },
  backgroundGradient: {
    flex: 1,
    borderRadius: 150,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingTop: 100,
    paddingBottom: 120,
  },
  titleSection: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  titleBackground: {
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  appTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '700',
    fontFamily: 'System',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    marginBottom: 5,
  },
  appSubtitle: {
    color: '#B0B0B0',
    fontSize: 14,
    fontWeight: '400',
    fontFamily: 'System',
    textShadowColor: 'rgba(0, 0, 0, 0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  viewfinderSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionSection: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  ambientLights: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
  },
  ambientLight: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#00B4FF',
    shadowColor: '#00B4FF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
  },
});

export default HomeScreen; 