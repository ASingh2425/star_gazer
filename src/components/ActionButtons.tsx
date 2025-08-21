import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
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

interface ActionButtonsProps {
  onScan: () => void;
  onUpload: () => void;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({ onScan, onUpload }) => {
  const scanGlow = useSharedValue(0);
  const uploadScale = useSharedValue(1);

  React.useEffect(() => {
    scanGlow.value = withRepeat(
      withTiming(1, { duration: 2000 }),
      -1,
      true
    );
  }, []);

  const scanGlowStyle = useAnimatedStyle(() => {
    const opacity = interpolate(scanGlow.value, [0, 0.5, 1], [0.3, 0.8, 0.3]);
    const scale = interpolate(scanGlow.value, [0, 0.5, 1], [1, 1.05, 1]);
    return {
      opacity,
      transform: [{ scale }],
    };
  });

  const uploadAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: uploadScale.value }],
  }));

  const handleScanPress = () => {
    scanGlow.value = withSpring(1, { damping: 10 });
    setTimeout(() => {
      scanGlow.value = withSpring(0, { damping: 10 });
    }, 200);
    onScan();
  };

  const handleUploadPress = () => {
    uploadScale.value = withSpring(0.95, { damping: 15 });
    setTimeout(() => {
      uploadScale.value = withSpring(1, { damping: 15 });
    }, 150);
    onUpload();
  };

  return (
    <View style={styles.container}>
      {/* Upload Image Button */}
      <Animated.View style={[styles.uploadContainer, uploadAnimatedStyle]}>
        <TouchableOpacity
          style={styles.uploadButton}
          onPress={handleUploadPress}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
            style={styles.uploadGradient}
          >
            <Ionicons name="cloud-upload-outline" size={24} color="#FFFFFF" />
            <Text style={styles.uploadText}>Upload Image</Text>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>

      {/* Scan Button */}
      <View style={styles.scanContainer}>
        {/* Glow Effect */}
        <Animated.View style={[styles.scanGlow, scanGlowStyle]}>
          <LinearGradient
            colors={['rgba(0, 180, 255, 0.4)', 'rgba(76, 0, 255, 0.2)', 'rgba(0, 180, 255, 0.4)']}
            style={styles.glowGradient}
          />
        </Animated.View>

        <TouchableOpacity
          style={styles.scanButton}
          onPress={handleScanPress}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#1E3A8A', '#3B82F6', '#8B5CF6']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.scanGradient}
          >
            <View style={styles.scanContent}>
              <Ionicons name="camera" size={32} color="#FFFFFF" />
              <Text style={styles.scanText}>Scan</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 20,
    paddingHorizontal: 20,
  },
  uploadContainer: {
    marginBottom: 10,
  },
  uploadButton: {
    borderRadius: 25,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  uploadGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
    paddingVertical: 15,
    gap: 10,
  },
  uploadText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    fontFamily: 'System',
  },
  scanContainer: {
    position: 'relative',
    alignItems: 'center',
  },
  scanGlow: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    zIndex: 1,
  },
  glowGradient: {
    flex: 1,
    borderRadius: 70,
  },
  scanButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    overflow: 'hidden',
    zIndex: 2,
    elevation: 8,
    shadowColor: '#00B4FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
  },
  scanGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanContent: {
    alignItems: 'center',
    gap: 8,
  },
  scanText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'System',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});

export default ActionButtons; 