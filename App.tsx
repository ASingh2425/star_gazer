import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming,
  interpolate
} from 'react-native-reanimated';
import HomeScreen from './src/screens/HomeScreen';
import SkyMapScreen from './src/screens/SkyMapScreen';
import CollectionsScreen from './src/screens/CollectionsScreen';
import NavigationBar from './src/components/NavigationBar';
import StatusBarComponent from './src/components/StatusBarComponent';

export default function App() {
  const [currentScreen, setCurrentScreen] = React.useState('home');
  
  // Animated nebula background
  const nebulaAnimation = useSharedValue(0);
  
  React.useEffect(() => {
    nebulaAnimation.value = withRepeat(
      withTiming(1, { duration: 10000 }),
      -1,
      true
    );
  }, []);

  const nebulaStyle = useAnimatedStyle(() => {
    const opacity = interpolate(nebulaAnimation.value, [0, 0.5, 1], [0.3, 0.6, 0.3]);
    const scale = interpolate(nebulaAnimation.value, [0, 0.5, 1], [1, 1.1, 1]);
    return {
      opacity,
      transform: [{ scale }],
    };
  });

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen />;
      case 'skymap':
        return <SkyMapScreen />;
      case 'collections':
        return <CollectionsScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Animated Nebula Background */}
      <Animated.View style={[styles.nebulaBackground, nebulaStyle]}>
        <LinearGradient
          colors={['rgba(76, 0, 255, 0.1)', 'rgba(0, 150, 255, 0.05)', 'rgba(76, 0, 255, 0.1)']}
          style={styles.nebulaGradient}
        />
      </Animated.View>

      {/* Star Field Background */}
      <View style={styles.starField}>
        {Array.from({ length: 100 }).map((_, index) => (
          <View
            key={index}
            style={[
              styles.star,
              {
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.8 + 0.2,
                animationDelay: `${Math.random() * 3}s`,
              },
            ]}
          />
        ))}
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        <StatusBarComponent />
        {renderScreen()}
        <NavigationBar 
          currentScreen={currentScreen} 
          onScreenChange={setCurrentScreen} 
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  nebulaBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  nebulaGradient: {
    flex: 1,
    borderRadius: 1000,
    transform: [{ scale: 2 }],
  },
  starField: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 2,
  },
  star: {
    position: 'absolute',
    width: 2,
    height: 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 1,
    shadowColor: '#FFFFFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  content: {
    flex: 1,
    zIndex: 3,
  },
}); 