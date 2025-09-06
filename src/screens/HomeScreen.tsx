import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { TaskCard, ProgressItem, CalendarCard } from '../components';
import { theme } from '../theme';

export const HomeScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.primary} />
      
      <LinearGradient
        colors={theme.gradients.purple}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <View style={styles.headerTop}>
            <View style={styles.menuIcon}>
              <View style={styles.menuLine} />
              <View style={styles.menuLine} />
              <View style={styles.menuLine} />
            </View>
            
            <TouchableOpacity style={styles.profileIcon}>
              <Text style={styles.profileText}>👤</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.greeting}>
            <Text style={styles.greetingText}>Hello, Daisy!</Text>
            <Text style={styles.greetingSubtext}>Have a nice day !</Text>
          </View>
          
          <View style={styles.tabsContainer}>
            <TouchableOpacity style={[styles.tab, styles.activeTab]}>
              <Text style={[styles.tabText, styles.activeTabText]}>My tasks</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tab}>
              <Text style={styles.tabText}>In progress</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tab}>
              <Text style={styles.tabText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
      
      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Task Cards Row */}
        <View style={styles.section}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.cardsContainer}
          >
            <TaskCard
              title="Project Z"
              subtitle="Back End Development"
              date="October 2020"
              gradient={[theme.colors.primary, theme.colors.primaryDark]}
              icon="👤"
              style={styles.taskCard}
            />
            
            <TaskCard
              title="Project Y"
              subtitle="UI Design"
              date="November 2020"
              gradient={[theme.colors.secondary, theme.colors.accent]}
              icon="👤"
              style={styles.taskCard}
            />
          </ScrollView>
        </View>
        
        {/* Progress Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Progress</Text>
          
          <ProgressItem
            title="Project Name Here"
            subtitle="2 days ago"
            icon="🔒"
          />
        </View>
        
        {/* Calendar Card - positioned to show alongside main content */}
        <View style={styles.calendarSection}>
          <CalendarCard
            month="Oct"
            year="2020"
            selectedDay={10}
            dayName="Mon"
          />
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
  menuIcon: {
    padding: theme.spacing.sm,
  },
  menuLine: {
    width: 20,
    height: 2,
    backgroundColor: theme.colors.textWhite,
    marginVertical: 2,
    borderRadius: 1,
  },
  profileIcon: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: {
    fontSize: 18,
    color: theme.colors.textWhite,
  },
  greeting: {
    marginBottom: theme.spacing.xl,
  },
  greetingText: {
    fontSize: theme.typography['3xl'],
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.textWhite,
    marginBottom: theme.spacing.xs,
  },
  greetingSubtext: {
    fontSize: theme.typography.base,
    color: theme.colors.textWhite,
    opacity: 0.8,
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.xs,
  },
  tab: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  tabText: {
    fontSize: theme.typography.sm,
    color: theme.colors.textWhite,
    opacity: 0.7,
    fontWeight: theme.typography.weights.medium,
  },
  activeTabText: {
    opacity: 1,
    fontWeight: theme.typography.weights.semibold,
  },
  content: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    paddingBottom: theme.spacing['2xl'],
  },
  section: {
    marginVertical: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: theme.typography.xl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text,
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  cardsContainer: {
    paddingHorizontal: theme.spacing.xs,
  },
  taskCard: {
    width: 200,
  },
  calendarSection: {
    marginTop: theme.spacing.lg,
  },
});