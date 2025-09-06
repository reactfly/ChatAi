import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { theme } from '../theme';

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const CalendarScreen: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(10);
  const [currentMonth, setCurrentMonth] = useState(9); // October (0-indexed)
  const [currentYear, setCurrentYear] = useState(2020);

  // Generate calendar days (simplified)
  const generateCalendarDays = () => {
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
    
    const days = [];
    
    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(null);
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    
    return days;
  };

  const days = generateCalendarDays();

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={theme.gradients.purple}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <View style={styles.headerTop}>
            <TouchableOpacity style={styles.backButton}>
              <Text style={styles.backButtonText}>‹</Text>
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Calendar</Text>
            <View style={styles.placeholder} />
          </View>
          
          <View style={styles.monthYearContainer}>
            <TouchableOpacity 
              onPress={() => setCurrentMonth(prev => prev > 0 ? prev - 1 : 11)}
            >
              <Text style={styles.monthYearText}>‹</Text>
            </TouchableOpacity>
            <Text style={styles.monthYearText}>
              {MONTHS[currentMonth]} {currentYear}
            </Text>
            <TouchableOpacity 
              onPress={() => setCurrentMonth(prev => prev < 11 ? prev + 1 : 0)}
            >
              <Text style={styles.monthYearText}>›</Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content}>
        <View style={styles.calendarContainer}>
          {/* Day headers */}
          <View style={styles.dayHeadersContainer}>
            {DAYS.map((day, index) => (
              <View key={index} style={styles.dayHeader}>
                <Text style={styles.dayHeaderText}>{day}</Text>
              </View>
            ))}
          </View>

          {/* Calendar grid */}
          <View style={styles.calendarGrid}>
            {days.map((day, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.dayCell,
                  day === selectedDate && styles.selectedDayCell,
                ]}
                onPress={() => day && setSelectedDate(day)}
                disabled={!day}
              >
                {day && (
                  <Text style={[
                    styles.dayCellText,
                    day === selectedDate && styles.selectedDayCellText,
                  ]}>
                    {day}
                  </Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Tasks for selected date */}
        <View style={styles.tasksContainer}>
          <Text style={styles.tasksTitle}>
            Tasks for {MONTHS[currentMonth]} {selectedDate}, {currentYear}
          </Text>
          
          <View style={styles.taskItem}>
            <View style={styles.taskTimeContainer}>
              <Text style={styles.taskTime}>9:00 AM</Text>
            </View>
            <View style={styles.taskDetails}>
              <Text style={styles.taskTitle}>UI Development</Text>
              <Text style={styles.taskDescription}>Work on mobile app interface</Text>
            </View>
          </View>

          <View style={styles.taskItem}>
            <View style={styles.taskTimeContainer}>
              <Text style={styles.taskTime}>2:00 PM</Text>
            </View>
            <View style={styles.taskDetails}>
              <Text style={styles.taskTitle}>Dashboard Review</Text>
              <Text style={styles.taskDescription}>Review dashboard components</Text>
            </View>
          </View>

          <View style={styles.taskItem}>
            <View style={styles.taskTimeContainer}>
              <Text style={styles.taskTime}>4:30 PM</Text>
            </View>
            <View style={styles.taskDetails}>
              <Text style={styles.taskTitle}>Landing Page</Text>
              <Text style={styles.taskDescription}>Update landing page design</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  headerContent: {
    paddingHorizontal: theme.spacing.md,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: theme.typography.xl,
    color: theme.colors.textWhite,
    fontWeight: theme.typography.weights.bold,
  },
  headerTitle: {
    fontSize: theme.typography['2xl'],
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.textWhite,
  },
  placeholder: {
    width: 40,
  },
  monthYearContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  monthYearText: {
    fontSize: theme.typography.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.textWhite,
  },
  content: {
    flex: 1,
  },
  calendarContainer: {
    backgroundColor: theme.colors.cardBackground,
    margin: theme.spacing.md,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.md,
    ...theme.shadows.md,
  },
  dayHeadersContainer: {
    flexDirection: 'row',
    marginBottom: theme.spacing.md,
  },
  dayHeader: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
  },
  dayHeaderText: {
    fontSize: theme.typography.sm,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.textSecondary,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 2,
  },
  selectedDayCell: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.lg,
  },
  dayCellText: {
    fontSize: theme.typography.base,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.text,
  },
  selectedDayCellText: {
    color: theme.colors.textWhite,
    fontWeight: theme.typography.weights.bold,
  },
  tasksContainer: {
    margin: theme.spacing.md,
    marginTop: 0,
  },
  tasksTitle: {
    fontSize: theme.typography.lg,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.lg,
  },
  taskItem: {
    flexDirection: 'row',
    backgroundColor: theme.colors.cardBackground,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  taskTimeContainer: {
    marginRight: theme.spacing.md,
    minWidth: 60,
  },
  taskTime: {
    fontSize: theme.typography.sm,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.primary,
  },
  taskDetails: {
    flex: 1,
  },
  taskTitle: {
    fontSize: theme.typography.base,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  taskDescription: {
    fontSize: theme.typography.sm,
    color: theme.colors.textSecondary,
  },
});