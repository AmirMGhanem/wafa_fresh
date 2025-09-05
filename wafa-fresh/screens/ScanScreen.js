import React from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Button, Card, Title, Paragraph, Surface } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ScanScreen() {
  const handleScanReceipt = () => {
    Alert.alert(
      'Scan Receipt',
      'Receipt scanning feature will be implemented soon!',
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Surface style={styles.cardContainer} elevation={4}>
          <Card style={styles.card}>
            <Card.Content style={styles.cardContent}>
              <View style={styles.iconContainer}>
                <Title style={styles.icon}>📱</Title>
              </View>
              
              <Title style={styles.title}>Scan Your Receipt</Title>
              <Paragraph style={styles.subtitle}>
                Take a photo of your grocery receipt to discover amazing recipes you can make with your ingredients.
              </Paragraph>
              
              <Button
                mode="contained"
                onPress={handleScanReceipt}
                style={styles.scanButton}
                contentStyle={styles.buttonContent}
                icon="camera"
              >
                Scan Receipt
              </Button>
            </Card.Content>
          </Card>
        </Surface>

        <Surface style={styles.infoCard} elevation={2}>
          <Card style={styles.infoCardContent}>
            <Card.Content>
              <Title style={styles.infoTitle}>How it works</Title>
              <Paragraph style={styles.infoText}>
                1. Take a clear photo of your receipt{'\n'}
                2. We'll extract the items automatically{'\n'}
                3. Get personalized recipe suggestions{'\n'}
                4. Cook amazing meals with what you have!
              </Paragraph>
            </Card.Content>
          </Card>
        </Surface>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  cardContainer: {
    borderRadius: 16,
    marginBottom: 20,
  },
  card: {
    borderRadius: 16,
  },
  cardContent: {
    padding: 32,
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 20,
  },
  icon: {
    fontSize: 64,
    textAlign: 'center',
  },
  title: {
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6200ee',
    marginBottom: 16,
  },
  subtitle: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 32,
  },
  scanButton: {
    borderRadius: 8,
    minWidth: 200,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  infoCard: {
    borderRadius: 12,
  },
  infoCardContent: {
    borderRadius: 12,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});
