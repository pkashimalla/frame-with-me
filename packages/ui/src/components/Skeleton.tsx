import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, type ViewStyle } from 'react-native';
import { tokens } from '../tokens';

type Props = { height?: number; style?: ViewStyle };

export function Skeleton({ height = 16, style }: Props) {
  const opacity = useRef(new Animated.Value(0.4)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.9, duration: 700, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.4, duration: 700, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);

  return <Animated.View style={[styles.box, { height, opacity }, style]} />;
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: tokens.color.lift,
    borderRadius: tokens.radius.sm,
    width: '100%',
  },
});
