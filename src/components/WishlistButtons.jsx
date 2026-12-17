import { COMPARE_MAX, useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { CompareIcon, HeartIcon } from './Icons';

// Кнопка «В избранное» (сердечко)
export function FavoriteButton({ product, withLabel = false }) {
  const { isFavorite, toggleFavorite } = useWishlist();
  const { notify } = useToast();
  const active = isFavorite(product.id);
  const label = active ? 'Убрать из избранного' : 'Добавить в избранное';

  return (
    <button
      className={`wish-btn wish-btn--fav${active ? ' is-active' : ''}${withLabel ? ' wish-btn--labeled' : ''}`}
      type="button"
      aria-pressed={active}
      aria-label={withLabel ? undefined : `${label}: ${product.title}`}
      title={label}
      onClick={() => {
        const added = toggleFavorite(product.id);
        notify(added ? `«${product.title}» добавлен в избранное` : `«${product.title}» убран из избранного`);
      }}
    >
      <HeartIcon filled={active} width={18} height={18} />
      {withLabel && <span>{active ? 'В избранном' : 'В избранное'}</span>}
    </button>
  );
}

// Кнопка «Сравнить» (столбики)
export function CompareButton({ product, withLabel = false }) {
  const { inCompare, toggleCompare } = useWishlist();
  const { notify } = useToast();
  const active = inCompare(product.id);
  const label = active ? 'Убрать из сравнения' : 'Добавить к сравнению';

  return (
    <button
      className={`wish-btn wish-btn--cmp${active ? ' is-active' : ''}${withLabel ? ' wish-btn--labeled' : ''}`}
      type="button"
      aria-pressed={active}
      aria-label={withLabel ? undefined : `${label}: ${product.title}`}
      title={label}
      onClick={() => {
        const result = toggleCompare(product.id);
        if (result === 'full') notify(`В сравнении можно держать не более ${COMPARE_MAX} товаров`);
        else notify(result === 'added' ? `«${product.title}» добавлен к сравнению` : `«${product.title}» убран из сравнения`);
      }}
    >
      <CompareIcon active={active} width={18} height={18} />
      {withLabel && <span>{active ? 'В сравнении' : 'Сравнить'}</span>}
    </button>
  );
}
