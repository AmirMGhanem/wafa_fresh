import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Title, Paragraph, List, Divider, Surface, Avatar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function UserScreen() {
  const userInfo = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    memberSince: 'January 2024',
    receiptsScanned: 12,
    recipesSaved: 8,
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Profile Header */}
          <Surface style={styles.profileCard} elevation={4}>
            <Card style={styles.card}>
              <Card.Content style={styles.profileContent}>
                <Avatar.Text 
                  size={80} 
                  label={userInfo.name.split(' ').map(n => n[0]).join('')}
                  style={styles.avatar}
                />
                <Title style={styles.name}>{userInfo.name}</Title>
                <Paragraph style={styles.email}>{userInfo.email}</Paragraph>
                <Paragraph style={styles.memberSince}>
                  Member since {userInfo.memberSince}
                </Paragraph>
              </Card.Content>
            </Card>
          </Surface>

          {/* Stats Cards */}
          <View style={styles.statsContainer}>
            <Surface style={styles.statCard} elevation={2}>
              <Card style={styles.statCardContent}>
                <Card.Content style={styles.statContent}>
                  <Title style={styles.statNumber}>{userInfo.receiptsScanned}</Title>
                  <Paragraph style={styles.statLabel}>Receipts Scanned</Paragraph>
                </Card.Content>
              </Card>
            </Surface>

            <Surface style={styles.statCard} elevation={2}>
              <Card style={styles.statCardContent}>
                <Card.Content style={styles.statContent}>
                  <Title style={styles.statNumber}>{userInfo.recipesSaved}</Title>
                  <Paragraph style={styles.statLabel}>Recipes Saved</Paragraph>
                </Card.Content>
              </Card>
            </Surface>
          </View>

          {/* Settings Menu */}
          <Surface style={styles.menuCard} elevation={2}>
            <Card style={styles.card}>
              <Card.Content style={styles.menuContent}>
                <Title style={styles.menuTitle}>Settings</Title>
                
                <List.Item
                  title="Account Settings"
                  description="Manage your account information"
                  left={(props) => <List.Icon {...props} icon="account" />}
                  right={(props) => <List.Icon {...props} icon="chevron-right" />}
                  onPress={() => {}}
                  style={styles.menuItem}
                />
                
                <Divider />
                
                <List.Item
                  title="Notifications"
                  description="Configure notification preferences"
                  left={(props) => <List.Icon {...props} icon="bell" />}
                  right={(props) => <List.Icon {...props} icon="chevron-right" />}
                  onPress={() => {}}
                  style={styles.menuItem}
                />
                
                <Divider />
                
                <List.Item
                  title="Privacy & Security"
                  description="Manage your privacy settings"
                  left={(props) => <List.Icon {...props} icon="shield" />}
                  right={(props) => <List.Icon {...props} icon="chevron-right" />}
                  onPress={() => {}}
                  style={styles.menuItem}
                />
                
                <Divider />
                
                <List.Item
                  title="Help & Support"
                  description="Get help and contact support"
                  left={(props) => <List.Icon {...props} icon="help-circle" />}
                  right={(props) => <List.Icon {...props} icon="chevron-right" />}
                  onPress={() => {}}
                  style={styles.menuItem}
                />
              </Card.Content>
            </Card>
          </Surface>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  profileCard: {
    borderRadius: 16,
    marginBottom: 20,
  },
  card: {
    borderRadius: 16,
  },
  profileContent: {
    alignItems: 'center',
    padding: 24,
  },
  avatar: {
    backgroundColor: '#6200ee',
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  email: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  memberSince: {
    fontSize: 14,
    color: '#999',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    borderRadius: 12,
    marginHorizontal: 4,
  },
  statCardContent: {
    borderRadius: 12,
  },
  statContent: {
    alignItems: 'center',
    padding: 16,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6200ee',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  menuCard: {
    borderRadius: 12,
  },
  menuContent: {
    padding: 0,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  menuItem: {
    paddingHorizontal: 16,
  },
});
