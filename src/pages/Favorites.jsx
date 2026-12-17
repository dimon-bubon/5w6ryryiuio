import { Link } from '../router';
import Breadcrumbs from '../components/Breadcrumbs';
import ProductCard from '../components/ProductCard';
import { useWishlist } from '../context/WishlistContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { withCount } from '../utils/format';

export default function Favorites() {
  usePageTitle('Избранное', 'Товары, которые вы отметили сердечком. Список хранится в вашем браузере.');
  const { favorites, clearFavorites } = useWishlist();

  return (
    <>
      <Breadcrumbs items={[{ label: 'Избранное' }]} />
      <h1 className="page-title">Избранное</h1>

      {favorites.length === 0 ? (
        <section className="empty-state" aria-labelledby="fav-empty-title">
          <h2 id="fav-empty-title">В избранном пока пусто</h2>
          <p>Нажмите на сердечко на карточке товара — он появится здесь, даже если вы закроете сайт.</p>
          <Link className="button" to="/catalog">Перейти в каталог</Link>
        </section>
      ) : (
        <section className="wish-page" aria-label="Избранные товары">
          <div className="wish-page__bar">
            <p role="status">{withCount(favorites.length, ['товар', 'товара', 'товаров'])} в избранном</p>
            <button className="button button--secondary" type="button" onClick={clearFavorites}>
              Очистить избранное
            </button>
          </div>
          <div className="products-grid">
            {favorites.map((product) => (
              <ProductCard key={product.id} product={product} orderMode="link" headingLevel="h2" />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
