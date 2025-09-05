import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Card, Title, Paragraph, Button, Chip, Surface, Searchbar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RecipesScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock recipe data
  const recipes = [
    {
      id: 1,
      title: 'Mediterranean Pasta',
      description: 'A delicious pasta dish with tomatoes, olives, and feta cheese. Perfect for a quick dinner.',
      prepTime: '15 min',
      difficulty: 'Easy',
      rating: 4.5,
      ingredients: ['Pasta', 'Tomatoes', 'Olives', 'Feta'],
      image: '🍝',
    },
    {
      id: 2,
      title: 'Chicken Stir Fry',
      description: 'Quick and healthy stir-fried chicken with mixed vegetables and soy sauce.',
      prepTime: '20 min',
      difficulty: 'Medium',
      rating: 4.2,
      ingredients: ['Chicken', 'Bell Peppers', 'Broccoli', 'Soy Sauce'],
      image: '🍗',
    },
    {
      id: 3,
      title: 'Vegetarian Curry',
      description: 'Aromatic curry with chickpeas, spinach, and coconut milk. Rich in flavor and nutrients.',
      prepTime: '25 min',
      difficulty: 'Medium',
      rating: 4.7,
      ingredients: ['Chickpeas', 'Spinach', 'Coconut Milk', 'Curry Spices'],
      image: '🍛',
    },
    {
      id: 4,
      title: 'Avocado Toast',
      description: 'Simple yet satisfying breakfast with mashed avocado, lemon, and your choice of toppings.',
      prepTime: '5 min',
      difficulty: 'Easy',
      rating: 4.0,
      ingredients: ['Bread', 'Avocado', 'Lemon', 'Salt'],
      image: '🥑',
    },
    {
      id: 5,
      title: 'Beef Tacos',
      description: 'Spicy ground beef tacos with lettuce, cheese, and salsa. A crowd favorite!',
      prepTime: '30 min',
      difficulty: 'Easy',
      rating: 4.3,
      ingredients: ['Ground Beef', 'Tortillas', 'Lettuce', 'Cheese'],
      image: '🌮',
    },
  ];

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const filteredRecipes = recipes.filter(recipe =>
    recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    recipe.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderRecipeCard = (recipe) => (
    <Surface key={recipe.id} style={styles.recipeCard} elevation={3}>
      <Card style={styles.card}>
        <Card.Content style={styles.cardContent}>
          <View style={styles.recipeHeader}>
            <View style={styles.recipeImage}>
              <Title style={styles.recipeEmoji}>{recipe.image}</Title>
            </View>
            <View style={styles.recipeInfo}>
              <Title style={styles.recipeTitle}>{recipe.title}</Title>
              <View style={styles.recipeMeta}>
                <Chip mode="outlined" compact style={styles.chip}>
                  {recipe.prepTime}
                </Chip>
                <Chip mode="outlined" compact style={styles.chip}>
                  {recipe.difficulty}
                </Chip>
                <Chip mode="outlined" compact style={styles.ratingChip}>
                  ⭐ {recipe.rating}
                </Chip>
              </View>
            </View>
          </View>
          
          <Paragraph style={styles.recipeDescription}>
            {recipe.description}
          </Paragraph>
          
          <View style={styles.ingredientsContainer}>
            <Paragraph style={styles.ingredientsLabel}>Key Ingredients:</Paragraph>
            <View style={styles.ingredientsList}>
              {recipe.ingredients.map((ingredient, index) => (
                <Chip key={index} mode="flat" compact style={styles.ingredientChip}>
                  {ingredient}
                </Chip>
              ))}
            </View>
          </View>
          
          <View style={styles.buttonContainer}>
            <Button
              mode="outlined"
              onPress={() => {}}
              style={styles.viewButton}
              compact
            >
              View Recipe
            </Button>
            <Button
              mode="contained"
              onPress={() => {}}
              style={styles.saveButton}
              compact
            >
              Save
            </Button>
          </View>
        </Card.Content>
      </Card>
    </Surface>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Searchbar
          placeholder="Search recipes..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />
      </View>
      
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.content}>
          <Title style={styles.sectionTitle}>
            {searchQuery ? `Search Results (${filteredRecipes.length})` : 'Suggested Recipes'}
          </Title>
          
          {filteredRecipes.length > 0 ? (
            filteredRecipes.map(renderRecipeCard)
          ) : (
            <Surface style={styles.emptyCard} elevation={2}>
              <Card style={styles.emptyCardContent}>
                <Card.Content style={styles.emptyContent}>
                  <Title style={styles.emptyEmoji}>🔍</Title>
                  <Title style={styles.emptyTitle}>No recipes found</Title>
                  <Paragraph style={styles.emptyDescription}>
                    Try adjusting your search terms or scan a receipt to get personalized suggestions.
                  </Paragraph>
                </Card.Content>
              </Card>
            </Surface>
          )}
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
  header: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  searchbar: {
    elevation: 2,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  recipeCard: {
    borderRadius: 12,
    marginBottom: 16,
  },
  card: {
    borderRadius: 12,
  },
  cardContent: {
    padding: 16,
  },
  recipeHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  recipeImage: {
    marginRight: 12,
  },
  recipeEmoji: {
    fontSize: 32,
    textAlign: 'center',
  },
  recipeInfo: {
    flex: 1,
  },
  recipeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  recipeMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  chip: {
    marginRight: 4,
    marginBottom: 4,
  },
  ratingChip: {
    backgroundColor: '#fff3cd',
  },
  recipeDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  ingredientsContainer: {
    marginBottom: 16,
  },
  ingredientsLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  ingredientsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  ingredientChip: {
    backgroundColor: '#e8f5e8',
    marginRight: 4,
    marginBottom: 4,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  viewButton: {
    flex: 1,
    marginRight: 8,
  },
  saveButton: {
    flex: 1,
    marginLeft: 8,
  },
  emptyCard: {
    borderRadius: 12,
  },
  emptyCardContent: {
    borderRadius: 12,
  },
  emptyContent: {
    alignItems: 'center',
    padding: 32,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
});
