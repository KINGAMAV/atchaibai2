import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert
} from 'react-native';
import { Calendar, Tag, FileText, Check } from 'lucide-react-native';
import { saveTransaction } from '../storage/expenseStorage';
import { THEME, CATEGORIES } from '../utils/helpers';

export default function AddExpenseScreen({ navigation }) {
  const [type, setType] = useState('expense'); // 'expense' or 'income'
  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('food');
  const [dateOption, setDateOption] = useState('today'); // 'today', 'yesterday', 'two_days'
  const [notes, setNotes] = useState('');

  const handleSave = async () => {
    const numAmount = parseFloat(amount.replace(',', '.'));
    
    if (isNaN(numAmount) || numAmount <= 0) {
      Alert.alert('Erreur', 'Veuillez saisir un montant valide supérieur à 0.');
      return;
    }
    if (!title.trim()) {
      Alert.alert('Erreur', 'Veuillez saisir un titre / description.');
      return;
    }
    if (!category) {
      Alert.alert('Erreur', 'Veuillez sélectionner une catégorie.');
      return;
    }

    // Determine target date
    const targetDate = new Date();
    if (dateOption === 'yesterday') {
      targetDate.setDate(targetDate.getDate() - 1);
    } else if (dateOption === 'two_days') {
      targetDate.setDate(targetDate.getDate() - 2);
    }

    try {
      await saveTransaction({
        title: title.trim(),
        amount: numAmount,
        type,
        category,
        date: targetDate.toISOString(),
        notes: notes.trim(),
      });
      navigation.goBack();
    } catch (error) {
      Alert.alert('Erreur', "Impossible d'enregistrer la transaction.");
    }
  };

  const currentThemeColor = type === 'expense' ? THEME.expense : THEME.income;

  return (
    <KeyboardAvoidingView 
      style={styles.keyboardContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 88 : 0}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        {/* Expense vs Income Toggle */}
        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              type === 'expense' && { backgroundColor: 'rgba(244, 63, 94, 0.15)', borderColor: THEME.expense }
            ]}
            onPress={() => {
              setType('expense');
              if (category === 'salary') setCategory('food');
            }}
          >
            <Text style={[styles.toggleText, type === 'expense' && { color: THEME.expense, fontWeight: '700' }]}>
              Dépense
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              type === 'income' && { backgroundColor: 'rgba(16, 185, 129, 0.15)', borderColor: THEME.income }
            ]}
            onPress={() => {
              setType('income');
              setCategory('salary');
            }}
          >
            <Text style={[styles.toggleText, type === 'income' && { color: THEME.income, fontWeight: '700' }]}>
              Revenu
            </Text>
          </TouchableOpacity>
        </View>

        {/* Large Amount Input */}
        <View style={styles.amountCard}>
          <Text style={styles.amountLabel}>Montant</Text>
          <View style={styles.amountInputRow}>
            <TextInput
              style={[styles.amountInput, { color: currentThemeColor }]}
              placeholder="0"
              placeholderTextColor={THEME.textMuted}
              keyboardType="numeric"
              value={amount}
              onChangeText={setAmount}
              autoFocus
            />
            <Text style={[styles.currencyLabel, { color: currentThemeColor }]}>FCFA</Text>
          </View>
        </View>

        {/* Details Form Card */}
        <View style={styles.formCard}>
          {/* Title / Description */}
          <View style={styles.inputGroup}>
            <View style={styles.inputHeader}>
              <Tag size={16} color={THEME.textMuted} style={styles.inputIcon} />
              <Text style={styles.inputLabel}>Titre / Description</Text>
            </View>
            <TextInput
              style={styles.textInput}
              placeholder="ex: Courses supermarché, Salaire..."
              placeholderTextColor={THEME.textMuted}
              value={title}
              onChangeText={setTitle}
            />
          </View>

          {/* Date Options */}
          <View style={styles.inputGroup}>
            <View style={styles.inputHeader}>
              <Calendar size={16} color={THEME.textMuted} style={styles.inputIcon} />
              <Text style={styles.inputLabel}>Date</Text>
            </View>
            <View style={styles.dateSelectorRow}>
              <TouchableOpacity
                style={[styles.dateOption, dateOption === 'today' && styles.dateOptionSelected]}
                onPress={() => setDateOption('today')}
              >
                <Text style={[styles.dateOptionText, dateOption === 'today' && styles.dateOptionTextSelected]}>
                  Aujourd'hui
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.dateOption, dateOption === 'yesterday' && styles.dateOptionSelected]}
                onPress={() => setDateOption('yesterday')}
              >
                <Text style={[styles.dateOptionText, dateOption === 'yesterday' && styles.dateOptionTextSelected]}>
                  Hier
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.dateOption, dateOption === 'two_days' && styles.dateOptionSelected]}
                onPress={() => setDateOption('two_days')}
              >
                <Text style={[styles.dateOptionText, dateOption === 'two_days' && styles.dateOptionTextSelected]}>
                  Avant-hier
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Notes (Optional) */}
          <View style={styles.inputGroup}>
            <View style={styles.inputHeader}>
              <FileText size={16} color={THEME.textMuted} style={styles.inputIcon} />
              <Text style={styles.inputLabel}>Commentaire (Optionnel)</Text>
            </View>
            <TextInput
              style={[styles.textInput, styles.notesInput]}
              placeholder="Ajouter des précisions..."
              placeholderTextColor={THEME.textMuted}
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={2}
            />
          </View>
        </View>

        {/* Category Selector Title */}
        <Text style={styles.sectionHeaderTitle}>Catégorie</Text>
        
        {/* Category Grid */}
        <View style={styles.categoryGrid}>
          {Object.keys(CATEGORIES).map((key) => {
            const cat = CATEGORIES[key];
            const isSelected = category === key;
            const CatIcon = cat.icon;

            // Filter salary from expenses
            if (type === 'expense' && key === 'salary') return null;
            // Focus income types on salary/gift/other
            if (type === 'income' && !['salary', 'gift', 'other'].includes(key)) return null;

            return (
              <TouchableOpacity
                key={key}
                style={[
                  styles.categoryItem,
                  isSelected && { borderColor: cat.color, backgroundColor: cat.bg }
                ]}
                onPress={() => setCategory(key)}
              >
                <View style={[styles.categoryIconCircle, { backgroundColor: cat.bg }]}>
                  <CatIcon size={20} color={cat.color} />
                </View>
                <Text style={[styles.categoryName, isSelected && { color: cat.color, fontWeight: '700' }]}>
                  {cat.name}
                </Text>
                {isSelected && (
                  <View style={[styles.checkmark, { backgroundColor: cat.color }]}>
                    <Check size={10} color={THEME.text} strokeWidth={3} />
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Enregistrer Button */}
        <TouchableOpacity
          style={[styles.saveButton, { backgroundColor: currentThemeColor }]}
          activeOpacity={0.8}
          onPress={handleSave}
        >
          <Text style={styles.saveButtonText}>Enregistrer</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
    backgroundColor: THEME.background,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: THEME.card,
    borderRadius: 16,
    padding: 6,
    borderWidth: 1,
    borderColor: THEME.border,
    marginBottom: 20,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  toggleText: {
    color: THEME.textMuted,
    fontSize: 14,
    fontWeight: '500',
  },
  amountCard: {
    backgroundColor: THEME.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: THEME.border,
    alignItems: 'center',
    marginBottom: 20,
  },
  amountLabel: {
    color: THEME.textMuted,
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 4,
  },
  amountInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  amountInput: {
    fontSize: 40,
    fontWeight: '800',
    textAlign: 'center',
    paddingVertical: 4,
    marginRight: 8,
    minWidth: 120,
  },
  currencyLabel: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 10,
  },
  formCard: {
    backgroundColor: THEME.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: THEME.border,
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 18,
  },
  inputHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  inputIcon: {
    marginRight: 6,
  },
  inputLabel: {
    color: THEME.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  textInput: {
    backgroundColor: THEME.cardSecondary,
    borderColor: THEME.border,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: THEME.text,
    fontSize: 15,
  },
  notesInput: {
    textAlignVertical: 'top',
    height: 60,
  },
  dateSelectorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dateOption: {
    flex: 1,
    backgroundColor: THEME.cardSecondary,
    borderColor: THEME.border,
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 10,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  dateOptionSelected: {
    borderColor: THEME.primary,
    backgroundColor: 'rgba(139, 92, 246, 0.12)',
  },
  dateOptionText: {
    color: THEME.textMuted,
    fontSize: 12,
    fontWeight: '500',
  },
  dateOptionTextSelected: {
    color: THEME.primary,
    fontWeight: '700',
  },
  sectionHeaderTitle: {
    color: THEME.text,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
    marginLeft: 4,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
    marginBottom: 24,
  },
  categoryItem: {
    width: '30.33%',
    backgroundColor: THEME.card,
    borderColor: THEME.border,
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginHorizontal: '1.5%',
    marginBottom: 12,
    position: 'relative',
  },
  categoryIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  categoryName: {
    color: THEME.textMuted,
    fontSize: 11,
    fontWeight: '500',
    textAlign: 'center',
  },
  checkmark: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButton: {
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  saveButtonText: {
    color: THEME.text,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
