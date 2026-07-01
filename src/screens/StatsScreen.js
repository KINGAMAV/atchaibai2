import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity
} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { TrendingDown, Calendar, Percent } from 'lucide-react-native';
import { getTransactions } from '../storage/expenseStorage';
import { THEME, CATEGORIES, formatCurrency } from '../utils/helpers';

export default function StatsScreen() {
  const isFocused = useIsFocused();
  const [transactions, setTransactions] = useState([]);
  const [totalExpense, setTotalExpense] = useState(0);
  const [categoryStats, setCategoryStats] = useState([]);

  const loadData = async () => {
    const list = await getTransactions();
    setTransactions(list);

    // Calculate total expenses and group by category
    const expenses = list.filter((item) => item.type === 'expense');
    
    let total = 0;
    const catMap = {};

    // Initialize map
    Object.keys(CATEGORIES).forEach((key) => {
      if (key !== 'salary') { // salary is for income
        catMap[key] = { amount: 0, count: 0 };
      }
    });
    catMap['other'] = { amount: 0, count: 0 }; // Ensure other exists

    expenses.forEach((item) => {
      const amt = parseFloat(item.amount) || 0;
      total += amt;
      
      const catKey = item.category || 'other';
      if (!catMap[catKey]) {
        catMap[catKey] = { amount: 0, count: 0 };
      }
      catMap[catKey].amount += amt;
      catMap[catKey].count += 1;
    });

    setTotalExpense(total);

    // Convert map to array and compute percentages
    const statsArray = Object.keys(catMap)
      .map((key) => {
        const amount = catMap[key].amount;
        const percentage = total > 0 ? (amount / total) * 100 : 0;
        return {
          key,
          amount,
          percentage,
          count: catMap[key].count,
          ...CATEGORIES[key]
        };
      })
      .filter((item) => item.amount > 0) // Only show categories with transactions
      .sort((a, b) => b.amount - a.amount); // Order by highest amount spent

    setCategoryStats(statsArray);
  };

  useEffect(() => {
    if (isFocused) {
      loadData();
    }
  }, [isFocused]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Main Stats Card */}
        <View style={styles.statsCard}>
          <View style={styles.statsHeader}>
            <Text style={styles.statsLabel}>Dépenses Totales</Text>
            <View style={styles.iconContainer}>
              <TrendingDown size={18} color={THEME.expense} />
            </View>
          </View>
          <Text style={styles.statsAmount}>{formatCurrency(totalExpense)}</Text>
          
          <View style={styles.statsDetailsRow}>
            <View style={styles.detailItem}>
              <Calendar size={14} color={THEME.textMuted} style={styles.detailIcon} />
              <Text style={styles.detailText}>
                {transactions.filter(t => t.type === 'expense').length} Dépenses
              </Text>
            </View>
            <View style={styles.detailItem}>
              <Percent size={14} color={THEME.textMuted} style={styles.detailIcon} />
              <Text style={styles.detailText}>
                {categoryStats.length} Catégories actives
              </Text>
            </View>
          </View>
        </View>

        {/* Section Title */}
        <Text style={styles.sectionTitle}>Répartition par Catégorie</Text>

        {categoryStats.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Aucune donnée de dépenses disponible.</Text>
            <Text style={styles.emptySubtext}>Ajoutez des dépenses pour voir les analyses s'afficher ici.</Text>
          </View>
        ) : (
          <View style={styles.breakdownCard}>
            {categoryStats.map((item) => {
              const CatIcon = item.icon;
              return (
                <View key={item.key} style={styles.categoryRow}>
                  {/* Category Details */}
                  <View style={styles.categoryInfo}>
                    <View style={[styles.iconWrapper, { backgroundColor: item.bg }]}>
                      <CatIcon size={18} color={item.color} />
                    </View>
                    <View style={styles.nameContainer}>
                      <Text style={styles.categoryName}>{item.name}</Text>
                      <Text style={styles.transactionCount}>
                        {item.count} transaction{item.count > 1 ? 's' : ''}
                      </Text>
                    </View>
                    <View style={styles.amountContainer}>
                      <Text style={styles.categoryAmount}>{formatCurrency(item.amount)}</Text>
                      <Text style={styles.categoryPercent}>
                        {item.percentage.toFixed(1)}%
                      </Text>
                    </View>
                  </View>

                  {/* Custom Progress Bar */}
                  <View style={styles.progressBarBg}>
                    <View 
                      style={[
                        styles.progressBarFill, 
                        { 
                          width: `${item.percentage}%`, 
                          backgroundColor: item.color 
                        }
                      ]} 
                    />
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.background,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },
  statsCard: {
    backgroundColor: THEME.card,
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: THEME.border,
    marginBottom: 24,
    shadowColor: THEME.expense,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 4,
    marginTop: 8,
  },
  statsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  statsLabel: {
    color: THEME.textMuted,
    fontSize: 14,
    fontWeight: '500',
  },
  iconContainer: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(244, 63, 94, 0.1)',
  },
  statsAmount: {
    fontSize: 32,
    fontWeight: '800',
    color: THEME.text,
    letterSpacing: -0.5,
    marginBottom: 16,
  },
  statsDetailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  detailIcon: {
    marginRight: 6,
  },
  detailText: {
    color: THEME.textMuted,
    fontSize: 13,
    fontWeight: '500',
  },
  sectionTitle: {
    color: THEME.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 14,
    marginLeft: 4,
  },
  breakdownCard: {
    backgroundColor: THEME.card,
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: THEME.border,
  },
  categoryRow: {
    marginBottom: 20,
  },
  categoryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  nameContainer: {
    flex: 1,
  },
  categoryName: {
    color: THEME.text,
    fontSize: 14,
    fontWeight: '600',
  },
  transactionCount: {
    color: THEME.textMuted,
    fontSize: 11,
    marginTop: 1,
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  categoryAmount: {
    color: THEME.text,
    fontSize: 14,
    fontWeight: '700',
  },
  categoryPercent: {
    color: THEME.textMuted,
    fontSize: 11,
    fontWeight: '500',
    marginTop: 1,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: THEME.cardSecondary,
    borderRadius: 3,
    width: '100%',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  emptyContainer: {
    backgroundColor: THEME.card,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: THEME.border,
    paddingVertical: 50,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: THEME.textMuted,
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 6,
    textAlign: 'center',
  },
  emptySubtext: {
    color: THEME.textMuted,
    fontSize: 13,
    textAlign: 'center',
    opacity: 0.7,
  },
});
