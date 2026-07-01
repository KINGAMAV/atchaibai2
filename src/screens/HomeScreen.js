import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  StatusBar,
  SafeAreaView
} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { Plus, ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react-native';
import { getTransactions, deleteTransaction } from '../storage/expenseStorage';
import { THEME, formatCurrency } from '../utils/helpers';
import ExpenseCard from '../components/ExpenseCard';

export default function HomeScreen({ navigation }) {
  const isFocused = useIsFocused();
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ balance: 0, income: 0, expense: 0 });

  const loadData = async () => {
    const list = await getTransactions();
    setTransactions(list);

    // Calculate income, expense, and balance
    let income = 0;
    let expense = 0;
    list.forEach((item) => {
      if (item.type === 'income') {
        income += parseFloat(item.amount) || 0;
      } else {
        expense += parseFloat(item.amount) || 0;
      }
    });

    setSummary({
      income,
      expense,
      balance: income - expense,
    });
  };

  useEffect(() => {
    if (isFocused) {
      loadData();
    }
  }, [isFocused]);

  const handleDelete = async (id) => {
    await deleteTransaction(id);
    loadData();
  };

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      {/* Solde Total Card */}
      <View style={styles.balanceCard}>
        <View style={styles.balanceHeader}>
          <Text style={styles.balanceLabel}>Solde Total</Text>
          <View style={styles.walletIconContainer}>
            <Wallet size={18} color={THEME.accent} />
          </View>
        </View>
        <Text style={[
          styles.balanceAmount,
          { color: summary.balance >= 0 ? THEME.text : THEME.expense }
        ]}>
          {formatCurrency(summary.balance)}
        </Text>
        
        {/* Divider */}
        <View style={styles.cardDivider} />

        {/* Income / Expense Columns */}
        <View style={styles.row}>
          {/* Income Column */}
          <View style={styles.statsColumn}>
            <View style={styles.statsHeader}>
              <View style={[styles.arrowBg, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
                <ArrowUpRight size={14} color={THEME.income} />
              </View>
              <Text style={styles.statsLabel}>Revenus</Text>
            </View>
            <Text style={[styles.statsValue, { color: THEME.income }]}>
              {formatCurrency(summary.income)}
            </Text>
          </View>

          {/* Expense Column */}
          <View style={styles.statsColumn}>
            <View style={styles.statsHeader}>
              <View style={[styles.arrowBg, { backgroundColor: 'rgba(244, 63, 94, 0.15)' }]}>
                <ArrowDownRight size={14} color={THEME.expense} />
              </View>
              <Text style={styles.statsLabel}>Dépenses</Text>
            </View>
            <Text style={[styles.statsValue, { color: THEME.expense }]}>
              {formatCurrency(summary.expense)}
            </Text>
          </View>
        </View>
      </View>

      {/* Recent Transactions Section Label */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Transactions Récentes</Text>
        {transactions.length > 5 && (
          <TouchableOpacity onPress={() => navigation.navigate('History')}>
            <Text style={styles.seeAllButton}>Voir tout</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={THEME.background} />
      
      <FlatList
        data={transactions.slice(0, 5)} // Only show top 5 on Home
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ExpenseCard item={item} onDelete={handleDelete} />
        )}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Aucune transaction pour le moment.</Text>
            <Text style={styles.emptySubtext}>Appuyez sur le bouton + pour commencer.</Text>
          </View>
        }
      />

      {/* Glowing Floating Action Button */}
      <TouchableOpacity 
        style={styles.fab} 
        activeOpacity={0.8}
        onPress={() => navigation.navigate('AddExpense')}
      >
        <Plus size={28} color={THEME.text} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.background,
  },
  listContent: {
    padding: 16,
    paddingBottom: 80, // Space for FAB
  },
  headerContainer: {
    marginBottom: 20,
  },
  balanceCard: {
    backgroundColor: THEME.card,
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: THEME.border,
    shadowColor: THEME.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
    marginTop: 8,
  },
  balanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  balanceLabel: {
    color: THEME.textMuted,
    fontSize: 14,
    fontWeight: '500',
  },
  walletIconContainer: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(6, 182, 212, 0.1)',
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  cardDivider: {
    height: 1,
    backgroundColor: THEME.border,
    marginVertical: 18,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statsColumn: {
    flex: 1,
  },
  statsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  arrowBg: {
    padding: 4,
    borderRadius: 6,
    marginRight: 6,
  },
  statsLabel: {
    color: THEME.textMuted,
    fontSize: 12,
    fontWeight: '500',
  },
  statsValue: {
    fontSize: 16,
    fontWeight: '700',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 10,
  },
  sectionTitle: {
    color: THEME.text,
    fontSize: 18,
    fontWeight: '700',
  },
  seeAllButton: {
    color: THEME.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    color: THEME.textMuted,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  emptySubtext: {
    color: THEME.textMuted,
    fontSize: 14,
    opacity: 0.7,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: THEME.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: THEME.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
});
