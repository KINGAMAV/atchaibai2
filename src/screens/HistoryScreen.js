import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView
} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { Search, Filter, X } from 'lucide-react-native';
import { getTransactions, deleteTransaction } from '../storage/expenseStorage';
import { THEME, CATEGORIES } from '../utils/helpers';
import ExpenseCard from '../components/ExpenseCard';

export default function HistoryScreen() {
  const isFocused = useIsFocused();
  const [allTransactions, setAllTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  
  // Filter states
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('all'); // 'all', 'expense', 'income'
  const [selectedCategory, setSelectedCategory] = useState(null); // category key or null

  const loadData = async () => {
    const list = await getTransactions();
    setAllTransactions(list);
    applyFilters(list, search, selectedType, selectedCategory);
  };

  useEffect(() => {
    if (isFocused) {
      loadData();
    }
  }, [isFocused]);

  // Re-apply filters whenever states change
  useEffect(() => {
    applyFilters(allTransactions, search, selectedType, selectedCategory);
  }, [search, selectedType, selectedCategory, allTransactions]);

  const applyFilters = (list, searchVal, typeVal, catVal) => {
    let result = [...list];

    // Filter by type
    if (typeVal !== 'all') {
      result = result.filter(item => item.type === typeVal);
    }

    // Filter by category
    if (catVal) {
      result = result.filter(item => item.category === catVal);
    }

    // Filter by search query
    if (searchVal.trim()) {
      const query = searchVal.toLowerCase().trim();
      result = result.filter(
        item => 
          item.title.toLowerCase().includes(query) || 
          (CATEGORIES[item.category] && CATEGORIES[item.category].name.toLowerCase().includes(query))
      );
    }

    setFilteredTransactions(result);
  };

  const handleDelete = async (id) => {
    await deleteTransaction(id);
    loadData();
  };

  const clearFilters = () => {
    setSearch('');
    setSelectedType('all');
    setSelectedCategory(null);
  };

  const hasActiveFilters = search.trim() !== '' || selectedType !== 'all' || selectedCategory !== null;

  return (
    <SafeAreaView style={styles.container}>
      {/* Search and Filters Header */}
      <View style={styles.filterHeader}>
        {/* Search Bar */}
        <View style={styles.searchBarContainer}>
          <Search size={18} color={THEME.textMuted} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Rechercher une transaction..."
            placeholderTextColor={THEME.textMuted}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <X size={16} color={THEME.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        {/* Type Filter Selector (Segmented) */}
        <View style={styles.typeSelector}>
          <TouchableOpacity
            style={[styles.typeButton, selectedType === 'all' && styles.typeButtonSelected]}
            onPress={() => setSelectedType('all')}
          >
            <Text style={[styles.typeButtonText, selectedType === 'all' && styles.typeButtonTextSelected]}>
              Tous
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.typeButton, selectedType === 'expense' && styles.typeButtonSelected]}
            onPress={() => setSelectedType('expense')}
          >
            <Text style={[styles.typeButtonText, selectedType === 'expense' && styles.typeButtonTextSelected]}>
              Dépenses
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.typeButton, selectedType === 'income' && styles.typeButtonSelected]}
            onPress={() => setSelectedType('income')}
          >
            <Text style={[styles.typeButtonText, selectedType === 'income' && styles.typeButtonTextSelected]}>
              Revenus
            </Text>
          </TouchableOpacity>
        </View>

        {/* Horizontal Category Chips */}
        <View style={styles.categoriesWrapper}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            <TouchableOpacity
              style={[
                styles.categoryChip,
                selectedCategory === null && styles.categoryChipSelected
              ]}
              onPress={() => setSelectedCategory(null)}
            >
              <Text style={[
                styles.categoryChipText,
                selectedCategory === null && styles.categoryChipTextSelected
              ]}>
                Toutes
              </Text>
            </TouchableOpacity>
            {Object.keys(CATEGORIES).map((key) => {
              const cat = CATEGORIES[key];
              const isSelected = selectedCategory === key;
              return (
                <TouchableOpacity
                  key={key}
                  style={[
                    styles.categoryChip,
                    isSelected && { borderColor: cat.color, backgroundColor: cat.bg }
                  ]}
                  onPress={() => setSelectedCategory(key)}
                >
                  <Text style={styles.emojiText}>{cat.emoji}</Text>
                  <Text style={[
                    styles.categoryChipText,
                    isSelected && { color: cat.color, fontWeight: '700' }
                  ]}>
                    {cat.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </View>

      {/* Transaction List */}
      <FlatList
        data={filteredTransactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ExpenseCard item={item} onDelete={handleDelete} />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Aucun résultat trouvé.</Text>
            {hasActiveFilters ? (
              <TouchableOpacity style={styles.clearButton} onPress={clearFilters}>
                <Text style={styles.clearButtonText}>Effacer les filtres</Text>
              </TouchableOpacity>
            ) : (
              <Text style={styles.emptySubtext}>Ajoutez des transactions dans l'onglet Accueil.</Text>
            )}
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.background,
  },
  filterHeader: {
    padding: 16,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: THEME.border,
    backgroundColor: THEME.background,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.card,
    borderRadius: 14,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: THEME.border,
    height: 48,
    marginBottom: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: THEME.text,
    fontSize: 14,
    height: '100%',
  },
  typeSelector: {
    flexDirection: 'row',
    backgroundColor: THEME.card,
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
    borderColor: THEME.border,
    marginBottom: 12,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeButtonSelected: {
    backgroundColor: THEME.cardSecondary,
    borderWidth: 1,
    borderColor: THEME.border,
  },
  typeButtonText: {
    color: THEME.textMuted,
    fontSize: 12,
    fontWeight: '500',
  },
  typeButtonTextSelected: {
    color: THEME.text,
    fontWeight: '700',
  },
  categoriesWrapper: {
    marginHorizontal: -16,
    marginBottom: 8,
  },
  categoriesScroll: {
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.card,
    borderWidth: 1,
    borderColor: THEME.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
  },
  categoryChipSelected: {
    borderColor: THEME.primary,
    backgroundColor: 'rgba(139, 92, 246, 0.12)',
  },
  emojiText: {
    marginRight: 4,
    fontSize: 12,
  },
  categoryChipText: {
    color: THEME.textMuted,
    fontSize: 12,
    fontWeight: '500',
  },
  categoryChipTextSelected: {
    color: THEME.primary,
    fontWeight: '700',
  },
  listContent: {
    padding: 16,
    paddingBottom: 30,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyText: {
    color: THEME.textMuted,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  emptySubtext: {
    color: THEME.textMuted,
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.7,
  },
  clearButton: {
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: THEME.primary,
  },
  clearButtonText: {
    color: THEME.text,
    fontSize: 13,
    fontWeight: '700',
  },
});
