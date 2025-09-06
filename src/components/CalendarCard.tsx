import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { theme } from '../theme';

interface CalendarCardProps {
  month: string;
  year: string;
  selectedDay: number;
  dayName: string;
  onPress?: () => void;
}

export const CalendarCard: React.FC<CalendarCardProps> = ({
  month,
  year,
  selectedDay,
  dayName,
  onPress,
}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.backArrow}>‹</Text>
        <Text style={styles.monthYear}>{month}, {year}</Text>
      </View>
      
      <View style={styles.dayContainer}>
        <View style={styles.selectedDay}>
          <Text style={styles.dayNumber}>{selectedDay}</Text>
          <Text style={styles.dayName}>{dayName}</Text>
        </View>
        
        <View style={styles.nextDay}>
          <Text style={styles.nextDayNumber}>{selectedDay + 1}</Text>
          <Text style={styles.nextDayName}>Tue</Text>
        </View>
      </View>
      
      <View style={styles.taskSection}>
        <Text style={styles.taskTitle}>Task</Text>
        <View style={styles.taskItem}>
          <View style={styles.taskIcon}>
            <Text style={styles.taskIconText}>🔒</Text>
          </View>
          <View>
            <Text style={styles.taskName}>UI Development</Text>
            <Text style={styles.taskTime}>2 days ago</Text>
          </View>
        </View>
        
        <View style={styles.taskItem}>
          <View style={styles.taskIcon}>
            <Text style={styles.taskIconText}>🔒</Text>
          </View>
          <View>
            <Text style={styles.taskName}>Dashboard</Text>
            <Text style={styles.taskTime}>4 days ago</Text>
          </View>
        </View>
        
        <View style={styles.taskItem}>
          <View style={styles.taskIcon}>
            <Text style={styles.taskIconText}>🔒</Text>
          </View>
          <View>
            <Text style={styles.taskName}>Landing Page</Text>
            <Text style={styles.taskTime}>6 days ago</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.cardBackground,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    margin: theme.spacing.md,
    ...theme.shadows.md,
    minHeight: 300,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  backArrow: {
    fontSize: theme.typography.xl,
    color: theme.colors.text,
    marginRight: theme.spacing.sm,
  },
  monthYear: {
    fontSize: theme.typography.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
  },
  dayContainer: {
    flexDirection: 'row',
    marginBottom: theme.spacing.lg,
  },
  selectedDay: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.lg,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    marginRight: theme.spacing.sm,
    alignItems: 'center',
    minWidth: 60,
  },
  dayNumber: {
    fontSize: theme.typography['2xl'],
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.textWhite,
  },
  dayName: {
    fontSize: theme.typography.sm,
    color: theme.colors.textWhite,
    opacity: 0.8,
  },
  nextDay: {
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    minWidth: 60,
  },
  nextDayNumber: {
    fontSize: theme.typography['2xl'],
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.textLight,
  },
  nextDayName: {
    fontSize: theme.typography.sm,
    color: theme.colors.textLight,
  },
  taskSection: {
    flex: 1,
  },
  taskTitle: {
    fontSize: theme.typography.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  taskIcon: {
    width: 32,
    height: 32,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.sm,
  },
  taskIconText: {
    fontSize: 14,
    color: theme.colors.textWhite,
  },
  taskName: {
    fontSize: theme.typography.base,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.text,
  },
  taskTime: {
    fontSize: theme.typography.sm,
    color: theme.colors.textSecondary,
  },
});