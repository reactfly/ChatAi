import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { theme } from '../theme';

interface TaskCardProps {
  title: string;
  subtitle: string;
  date: string;
  gradient: string[];
  icon?: string;
  onPress?: () => void;
  style?: ViewStyle;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  title,
  subtitle,
  date,
  gradient,
  icon = '👤',
  onPress,
  style,
}) => {
  return (
    <TouchableOpacity style={[styles.container, style]} onPress={onPress}>
      <LinearGradient
        colors={gradient}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <Text style={styles.icon}>{icon}</Text>
            </View>
            <Text style={styles.title}>{title}</Text>
          </View>
          
          <Text style={styles.subtitle}>{subtitle}</Text>
          
          <View style={styles.footer}>
            <Text style={styles.date}>{date}</Text>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: theme.spacing.sm,
    marginVertical: theme.spacing.xs,
  },
  gradient: {
    borderRadius: theme.borderRadius.xl,
    minHeight: 160,
    ...theme.shadows.md,
  },
  content: {
    padding: theme.spacing.md,
    flex: 1,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: theme.borderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.sm,
  },
  icon: {
    fontSize: 16,
  },
  title: {
    fontSize: theme.typography.sm,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.textWhite,
    opacity: 0.9,
  },
  subtitle: {
    fontSize: theme.typography.lg,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.textWhite,
    marginBottom: theme.spacing.md,
  },
  footer: {
    marginTop: 'auto',
  },
  date: {
    fontSize: theme.typography.sm,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.textWhite,
    opacity: 0.8,
  },
});