import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProductCard({ product, onPress }) {
  const img = product.thumbnail || product.images?.[0];
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {img ? <Image source={{ uri: img }} style={styles.image} /> : <View style={[styles.image, styles.placeholder]} />}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{product.title}</Text>
        <Text style={styles.price}>R$ {Number(product.price).toFixed(2)}</Text>
        <Text style={styles.discount}>{product.discountPercentage}% off</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', backgroundColor: '#fafafa', borderRadius: 8, marginBottom: 10, overflow: 'hidden', elevation: 2 },
  image: { width: 100, height: 100, resizeMode: 'cover' },
  placeholder: { backgroundColor: '#eee' },
  info: { flex: 1, padding: 10, justifyContent: 'center' },
  title: { fontWeight: '600', marginBottom: 6 },
  price: { fontWeight: '700' },
  discount: { color: '#888', marginTop: 4 },
});
