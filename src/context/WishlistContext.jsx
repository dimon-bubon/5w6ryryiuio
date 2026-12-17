import { createContext, useCallback, useContext, useMemo } from 'react';
import { getProduct } from '../data/products';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Избранное и сравнение хранятся в localStorage (как корзина): только id товаров.
// Избранное — без ограничений; в сравнении максимум COMPARE_MAX товаров, чтобы таблица помещалась на экране.
export const COMPARE_MAX = 4;

const FAV_KEY = 'shop.favorites.v1';
const CMP_KEY = 'shop.compare.v1';
const EMPTY = [];

const WishlistContext = createContext(null);

// Из сохранённых id оставляем только существующие товары, без повторов
function toProducts(stored) {
  const ids = Array.isArray(stored) ? stored : [];
  return [...new Set(ids)].map(getProduct).filter(Boolean);
}

export function WishlistProvider({ children }) {
  const [favStored, setFavStored] = useLocalStorage(FAV_KEY, EMPTY);
  const [cmpStored, setCmpStored] = useLocalStorage(CMP_KEY, EMPTY);

  const favorites = useMemo(() => toProducts(favStored), [favStored]);
  const compare = useMemo(() => toProducts(cmpStored), [cmpStored]);

  const isFavorite = useCallback((id) => favorites.some((p) => p.id === id), [favorites]);
  const inCompare = useCallback((id) => compare.some((p) => p.id === id), [compare]);

  // Возвращает true, если товар теперь в избранном
  const toggleFavorite = useCallback(
    (id) => {
      let added = false;
      setFavStored((prev) => {
        const list = Array.isArray(prev) ? prev : [];
        added = !list.includes(id);
        return added ? [...list, id] : list.filter((item) => item !== id);
      });
      return added;
    },
    [setFavStored]
  );

  const clearFavorites = useCallback(() => setFavStored(EMPTY), [setFavStored]);

  // Возвращает 'added' | 'removed' | 'full'
  const toggleCompare = useCallback(
    (id) => {
      let result = 'added';
      setCmpStored((prev) => {
        const list = Array.isArray(prev) ? prev : [];
        if (list.includes(id)) {
          result = 'removed';
          return list.filter((item) => item !== id);
        }
        if (list.length >= COMPARE_MAX) {
          result = 'full';
          return list;
        }
        return [...list, id];
      });
      return result;
    },
    [setCmpStored]
  );

  const removeFromCompare = useCallback(
    (id) => setCmpStored((prev) => (Array.isArray(prev) ? prev.filter((item) => item !== id) : EMPTY)),
    [setCmpStored]
  );
  const clearCompare = useCallback(() => setCmpStored(EMPTY), [setCmpStored]);

  const value = useMemo(
    () => ({
      favorites, compare,
      isFavorite, inCompare,
      toggleFavorite, clearFavorites,
      toggleCompare, removeFromCompare, clearCompare,
    }),
    [favorites, compare, isFavorite, inCompare, toggleFavorite, clearFavorites, toggleCompare, removeFromCompare, clearCompare]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export const useWishlist = () => useContext(WishlistContext);
