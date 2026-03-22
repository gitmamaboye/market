import React from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"; // Recommended for notch handling
import { PRODUCTS } from "../constants/data";
import ProductCard from "./ProductCard";

const Products = () => {
  // Component for Search and Categories at the top
  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.title}>Mauri Market</Text>
      <TextInput placeholder="Search products..." style={styles.searchBar} />
      {/* Add your CategoryList component here later */}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => console.log("Selected:", item.name)}
          />
        )}
        numColumns={2} // Creates the grid layout
        columnWrapperStyle={styles.row} // Adds spacing between columns
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  header: {
    marginVertical: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#1a1a1a",
  },
  searchBar: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#eee",
    fontSize: 16,
  },
  row: {
    justifyContent: "space-between", // Ensures cards stay on opposite sides
  },
});

export default Products;
