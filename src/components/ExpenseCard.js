import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Trash2 } from 'lucide-react-native';
import { THEME, CATEGORIES, formatCurrency, formatDate } from '../utils/helpers';

export default function ExpenseCard({ item, onDelete }) {
  const categoryInfo = CATEGORIES[item.category] || CATEGORIES.other;
  const CategoryIcon = categoryInfo.icon;
  const isIncome = item.type === 'income';

  const handleLongPress = () => {
    if (onDelete) {
      Alert.alert(
        'Supprimer la transaction',
        `Voulez-vous supprimer "${item.title}" ?`,
        [
          { text: 'Annuler', style: 'cancel' },
          { 
            text: 'Supprimer', 
            style: 'destructive',
            onPress: () => onDelete(item.id) 
          }
        ]
      );
    }
  };

  return (
    <TouchableOpacity 
      style={styles.card} 
      activeOpacity={0.7}
      onLongPress={handleLongPress}
    >
      <View style={styles.leftSection}>
        {/* Category Icon with custom background opacity */}
        <View style={[styles.iconWrapper, { backgroundColor: categoryInfo.bg }]}>
          <CategoryIcon size={20} color={categoryInfo.color} />
        </View>
        
        {/* Text Details */}
        <View style={styles.textDetails}>
          <Text style={styles.title} numberOfLines={1}>
            {item.title}
          </Text>
          <View style={styles.subtextContainer}>
            <Text style={[styles.categoryName, { color: categoryInfo.color }]}>
              {categoryInfo.name}
            </Text>
            <Text style={styles.separator}>•</Text>
            <Text style={styles.date}>
              {formatDate(item.date)}
            </Text>
          </View>
        </View>
      </View>

      {/* Amount and delete info */}
      <View style={styles.rightSection}>
        <Text style={[
          styles.amount, 
          { color: isIncome ? THEME.income : THEME.expense }
        ]}>
          {isIncome ? '+' : '-'} {formatCurrency(item.amount)}
        </Text>
        {item.notes ? (
          <Text style={styles.notes} numberOfLines={1}>
            {item.notes}
          </Text>
        ) : null}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: THEME.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: THEME.border,
    // Soft shadow for iOS/Android
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  textDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    color: THEME.text,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '500',
  },
  separator: {
    color: THEME.textMuted,
    marginHorizontal: 6,
    fontSize: 10,
  },
  date: {
    color: THEME.textMuted,
    fontSize: 12,
  },
  rightSection: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  amount: {
    fontSize: 15,
    fontWeight: '700',
  },
  notes: {
    fontSize: 11,
    color: THEME.textMuted,
    marginTop: 2,
    fontStyle: 'italic',
    maxWidth: 120,
  },
});
