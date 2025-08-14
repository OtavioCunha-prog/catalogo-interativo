import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator, StyleSheet, RefreshControl } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import ProductCard from '../components/ProductCard';
import { fetchProductsByTab, setTab } from '../store/slices/productsSlice';
import { signOut } from '../store/slices/authSlice';

export default function ProductListScreen({ navigation }) {
  const dispatch = useDispatch();
  const { tab, itemsByTab, loading, error } = useSelector((state) => state.products);

  useEffect(() => { dispatch(fetchProductsByTab(tab)); }, [tab]);

  const onRefresh = () => dispatch(fetchProductsByTab(tab));
  const data = itemsByTab[tab] || [];
  const renderItem = ({ item }) => (<ProductCard product={item} onPress={() => navigation.navigate('Details', { id: item.id })} />);

  return (
    <View style={styles.container}>
      <View style={styles.tabRow}>
        <TouchableOpacity style={[styles.tab, tab === 'masculino' && styles.tabActive]} onPress={() => dispatch(setTab('masculino'))}>
          <Text style={[styles.tabText, tab === 'masculino' && styles.tabTextActive]}>Masculino</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab, tab === 'feminino' && styles.tabActive]} onPress={() => dispatch(setTab('feminino'))}>
          <Text style={[styles.tabText, tab === 'feminino' && styles.tabTextActive]}>Feminino</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logout} onPress={() => { dispatch(signOut()); navigation.reset({ index: 0, routes: [{ name: 'Login' }] }); }}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      {loading ? <ActivityIndicator size="large" style={{ marginTop: 20 }} /> :
       error ? <Text style={styles.error}>{error}</Text> :
       <FlatList
          data={data}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 10 }}
          refreshControl={<RefreshControl refreshing={loading} onRefresh={onRefresh} />}
        />
      }
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  tabRow: { flexDirection: 'row', padding: 8, justifyContent: 'center' },
  tab: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, marginHorizontal: 6, borderWidth: 1, borderColor: '#ccc' },
  tabActive: { backgroundColor: '#0066CC', borderColor: '#0066CC' },
  tabText: { color: '#333', fontWeight: '600' },
  tabTextActive: { color: '#fff' },
  logout: { position: 'absolute', right: 12, top: 6, zIndex: 10, padding: 6 },
  logoutText: { color: '#d00' },
  error: { color: 'red', textAlign: 'center', marginTop: 20 }
});
