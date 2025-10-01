import { useState, useEffect } from 'react';
import { supabase, ShoppingList, ShoppingListItem } from '../lib/supabase';
import { useUser } from '../contexts/UserContext';

export const useShoppingLists = (week?: number) => {
  const { profile } = useUser();
  const [shoppingLists, setShoppingLists] = useState<ShoppingList[]>([]);
  const [shoppingListItems, setShoppingListItems] = useState<ShoppingListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!profile?.id) return;

    const fetchShoppingLists = async () => {
      try {
        setLoading(true);
        setError(null);

        let query = supabase
          .from('shopping_lists')
          .select('*')
          .eq('user_id', profile.id)
          .order('week', { ascending: true });

        if (week !== undefined) {
          query = query.eq('week', week);
        }

        const { data: lists, error: listsError } = await query;

        if (listsError) {
          throw listsError;
        }

        setShoppingLists(lists || []);

        // Buscar itens das listas
        if (lists && lists.length > 0) {
          const listIds = lists.map(list => list.id);
          const { data: items, error: itemsError } = await supabase
            .from('shopping_list_items')
            .select('*')
            .in('shopping_list_id', listIds)
            .order('category', { ascending: true })
            .order('ingredient_name', { ascending: true });

          if (itemsError) {
            throw itemsError;
          }

          setShoppingListItems(items || []);
        }
      } catch (err) {
        console.error('Erro ao buscar listas de compras:', err);
        setError(err instanceof Error ? err.message : 'Erro desconhecido');
      } finally {
        setLoading(false);
      }
    };

    fetchShoppingLists();
  }, [profile?.id, week]);

  const createShoppingList = async (weekNumber: number, listName?: string) => {
    try {
      const { data, error } = await supabase
        .from('shopping_lists')
        .insert({
          user_id: profile?.id,
          week: weekNumber,
          list_name: listName || `Lista de Compras Semana ${weekNumber}`,
          is_active: true
        })
        .select()
        .single();

      if (error) {
        throw error;
      }

      setShoppingLists(prev => [...prev, data]);
      return data;
    } catch (err) {
      console.error('Erro ao criar lista de compras:', err);
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
      throw err;
    }
  };

  const addItemToShoppingList = async (
    shoppingListId: string, 
    ingredientName: string, 
    quantity?: number, 
    unit?: string, 
    category?: string,
    estimatedPrice?: number,
    notes?: string
  ) => {
    try {
      const { data, error } = await supabase
        .from('shopping_list_items')
        .insert({
          shopping_list_id: shoppingListId,
          ingredient_name: ingredientName,
          quantity,
          unit,
          category,
          estimated_price: estimatedPrice,
          notes,
          is_purchased: false
        })
        .select()
        .single();

      if (error) {
        throw error;
      }

      setShoppingListItems(prev => [...prev, data]);
      return data;
    } catch (err) {
      console.error('Erro ao adicionar item à lista:', err);
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
      throw err;
    }
  };

  const toggleItemPurchased = async (itemId: string, purchased: boolean) => {
    try {
      const { error } = await supabase
        .from('shopping_list_items')
        .update({
          is_purchased: purchased,
          purchased_at: purchased ? new Date().toISOString() : null,
          updated_at: new Date().toISOString()
        })
        .eq('id', itemId);

      if (error) {
        throw error;
      }

      // Atualizar estado local
      setShoppingListItems(prev => 
        prev.map(item => 
          item.id === itemId 
            ? { 
                ...item, 
                is_purchased: purchased, 
                purchased_at: purchased ? new Date().toISOString() : undefined,
                updated_at: new Date().toISOString()
              }
            : item
        )
      );
    } catch (err) {
      console.error('Erro ao marcar item como comprado:', err);
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
    }
  };

  const removeItemFromList = async (itemId: string) => {
    try {
      const { error } = await supabase
        .from('shopping_list_items')
        .delete()
        .eq('id', itemId);

      if (error) {
        throw error;
      }

      setShoppingListItems(prev => prev.filter(item => item.id !== itemId));
    } catch (err) {
      console.error('Erro ao remover item da lista:', err);
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
    }
  };

  const getItemsByShoppingList = (shoppingListId: string) => {
    return shoppingListItems.filter(item => item.shopping_list_id === shoppingListId);
  };

  const getItemsByCategory = (shoppingListId: string, category: string) => {
    return shoppingListItems.filter(item => 
      item.shopping_list_id === shoppingListId && item.category === category
    );
  };

  const getPurchasedItemsCount = (shoppingListId?: string) => {
    const filteredItems = shoppingListId 
      ? shoppingListItems.filter(item => item.shopping_list_id === shoppingListId)
      : shoppingListItems;
    
    return filteredItems.filter(item => item.is_purchased).length;
  };

  const getTotalEstimatedPrice = (shoppingListId?: string) => {
    const filteredItems = shoppingListId 
      ? shoppingListItems.filter(item => item.shopping_list_id === shoppingListId)
      : shoppingListItems;
    
    return filteredItems.reduce((total, item) => {
      return total + (item.estimated_price || 0);
    }, 0);
  };

  return {
    shoppingLists,
    shoppingListItems,
    loading,
    error,
    createShoppingList,
    addItemToShoppingList,
    toggleItemPurchased,
    removeItemFromList,
    getItemsByShoppingList,
    getItemsByCategory,
    getPurchasedItemsCount,
    getTotalEstimatedPrice
  };
};
