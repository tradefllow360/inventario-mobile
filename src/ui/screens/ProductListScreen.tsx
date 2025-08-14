import React, { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator, Pressable } from "react-native";
import { Product } from "../../domain/entities/Product";
import { ProductApiRepository } from "../../infrastructure/api/ProductApiRepository";
import { ProductService } from "../../application/ProductService";

export default function ProductListScreen() {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showLow, setShowLow] = useState(false);

  const service = new ProductService(new ProductApiRepository());

  async function load() {
    setLoading(true);
    const data = showLow ? await service.fetchLowStock() : await service.fetchProducts();
    setItems(data);
    setLoading(false);
  }

  useEffect(() => { load(); }, [showLow]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator />
        <Text style={{ marginTop: 8, color: "#6B21A8" }}>Cargando productos...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Pressable
        onPress={() => setShowLow(v => !v)}
        style={{ padding: 12, borderRadius: 16, borderWidth: 1, alignSelf: "flex-start", marginBottom: 12 }}>
        <Text style={{ fontWeight: "bold", color: "#6B21A8" }}>
          {showLow ? "Ver todos" : "Ver bajo stock"}
        </Text>
      </Pressable>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        renderItem={({ item }) => (
          <View style={{ padding: 12, borderRadius: 16, borderWidth: 1 }}>
            <Text style={{ fontSize: 16, fontWeight: "600", color: "#6B21A8" }}>{item.name}</Text>
            <Text>Stock: {item.stock} (mín: {item.minStock})</Text>
            {item.isLowStock() && <Text style={{ marginTop: 4 }}>⚠️ Bajo stock</Text>}
          </View>
        )}
        ListEmptyComponent={<Text style={{ color: "#6B21A8" }}>No hay productos.</Text>}
      />
    </View>
  );
}
