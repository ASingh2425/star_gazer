import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  interpolateColor
} from 'react-native-reanimated';

interface NavigationBarProps {
  currentScreen: string;
  onScreenChange: (screen: string) => void;
}

const NavigationBar: React.FC<NavigationBarProps> = ({ currentScreen, onScreenChange }) => {
  const navItems = [
    { id: 'home', icon: 'home-outline', activeIcon: 'home' },
    { id: 'skymap', icon: 'map-outline', activeIcon: 'map' },
    { id: 'collections', icon: 'bookmark-outline', activeIcon: 'bookmark' },
  ];

  const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

  return (
    <BlurView intensity={30} style={styles.container}>
      <View style={styles.navigationBar}>
        {navItems.map((item) => {
          const isActive = currentScreen === item.id;
          const scale = useSharedValue(isActive ? 1.1 : 1);
          const glowOpacity = useSharedValue(isActive ? 1 : 0);

          React.useEffect(() => {
            scale.value = withSpring(isActive ? 1.1 : 1, { damping: 15 });
            glowOpacity.value = withSpring(isActive ? 1 : 0, { damping: 15 });
          }, [isActive]);

          const animatedStyle = useAnimatedStyle(() => ({
            transform: [{ scale: scale.value }],
          }));

          const glowStyle = useAnimatedStyle(() => ({
            opacity: glowOpacity.value,
          }));

          return (
            <View key={item.id} style={styles.navItem}>
              {/* Glow Effect */}
              <Animated.View style={[styles.glowEffect, glowStyle]} />
              
              <AnimatedTouchable
                style={[styles.navButton, animatedStyle]}
                onPress={() => onScreenChange(item.id)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={isActive ? item.activeIcon : item.icon}
                  size={24}
                  color={isActive ? '#00B4FF' : '#FFFFFF'}
                />
              </AnimatedTouchable>
            </View>
          );
        })}
      </View>
    </BlurView>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  navigationBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingBottom: 35,
  },
  navItem: {
    alignItems: 'center',
    position: 'relative',
  },
  navButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  glowEffect: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#00B4FF',
    shadowColor: '#00B4FF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 15,
  },
});

export default NavigationBar; 