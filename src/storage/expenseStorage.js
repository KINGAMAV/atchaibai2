import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@atchaibai_transactions';

/**
 * Fetch all saved transactions (incomes and expenses).
 * Returns transactions sorted by date (newest first).
 */
export const getTransactions = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    if (jsonValue !== null) {
      const transactions = JSON.parse(jsonValue);
      // Sort newest first
      return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
    }
    return [];
  } catch (error) {
    console.error('Error fetching transactions:', error);
    return [];
  }
};

/**
 * Save a new transaction.
 */
export const saveTransaction = async (transaction) => {
  try {
    const currentTransactions = await getTransactions();
    const newTransaction = {
      id: Date.now().toString(), // Generate a simple unique ID
      ...transaction,
      date: transaction.date || new Date().toISOString(),
    };
    const updated = [newTransaction, ...currentTransactions];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return newTransaction;
  } catch (error) {
    console.error('Error saving transaction:', error);
    throw error;
  }
};

/**
 * Delete a transaction by ID.
 */
export const deleteTransaction = async (id) => {
  try {
    const currentTransactions = await getTransactions();
    const filtered = currentTransactions.filter((item) => item.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return filtered;
  } catch (error) {
    console.error('Error deleting transaction:', error);
    throw error;
  }
};

/**
 * Update an existing transaction.
 */
export const updateTransaction = async (updatedTransaction) => {
  try {
    const currentTransactions = await getTransactions();
    const updated = currentTransactions.map((item) =>
      item.id === updatedTransaction.id ? updatedTransaction : item
    );
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updatedTransaction;
  } catch (error) {
    console.error('Error updating transaction:', error);
    throw error;
  }
};

/**
 * Clear all transaction data from storage.
 */
export const clearAllTransactions = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing storage:', error);
    return false;
  }
};
