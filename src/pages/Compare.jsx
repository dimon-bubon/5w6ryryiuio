import { useMemo, useState } from 'react';
import { Link } from '../router';
import Breadcrumbs from '../components/Breadcrumbs';
import CartControl from '../components/CartControl';
import { CloseIcon } from '../components/Icons';
import { RatingValue, Stars } from '../components/Rating';
import ResponsiveImage, { SIZES } from '../components/ResponsiveImage';
import { COMPARE_MAX, useWishlist } from '../context/WishlistContext';
import { categoryLabel } from '../data/products';
import { usePageTitle } from '../hooks/usePageTitle';
import { withCount } from '../utils/format';
import { formatPrice, getProductStatus } from '../utils/product';

const DASH = '—';

// Строки таблицы: сначала общие параметры, затем характеристики из product.specs
// (объединение по названиям: если у товара параметра нет, в ячейке тире).
function buildRows(products) {
  const base = [
    { name: 'Категория', get: (p) => categoryLabel(p.category) },
    { name: 'Цена', get: (p) => formatPrice(p.price) + (p.oldPrice ? ` (было ${formatPrice(p.oldPrice)})` : ''), key: (p) => p.price },
    { name: 'Рейтинг', get: (p) => `${p.rating} (${withCount(p.reviewsCount, ['отзыв', 'отзыва', 'отзывов'])})`, key: (p) => p.rating },
    { name: 'Наличие', get: (p) => getProductStatus(p).label },
    { name: 'Артикул', get: (p) => p.sku, skipDiff: true },
  ];

  const specNames = [];
  products.forEach((p) =>
    (p.specs ?? []).forEach(([name]) => {
      if (!specNames.includes(name)) specNames.push(name);
    })
  );
  const specs = specNames.map((name) => ({
    name,
    get: (p) => (p.specs ?? []).find(([n]) => n === name)?.[1] ?? DASH,
  }));

  return [...base, ...specs].map((row) => ({
    ...row,
    values: products.map(row.get),
  }));
}

export default function Compare() {
  usePageTitle('Сравнение товаров', 'Сравнение характеристик, цен и наличия выбранных товаров в одной таблице.');
  const { compare, removeFromCompare, clearCompare } = useWishlist();
  const [onlyDiff, setOnlyDiff] = useState(false);

  const rows = useMemo(() => buildRows(compare), [compare]);
  const cheapest = Math.min(...compare.map((p) => p.price));
  const bestRating = Math.max(...compare.map((p) => p.rating));

  // Строка «различается», если значения в ячейках не совпадают
  const isDiff = (row) => new Set(row.values).size > 1;
  const visibleRows = onlyDiff ? rows.filter((row) => isDiff(row) && !row.skipDiff) : rows;

  return (
    <>
      <Breadcrumbs items={[{ label: 'Сравнение' }]} />
      <h1 className="page-title">Сравнение товаров</h1>

      {compare.length === 0 ? (
        <section className="empty-state" aria-labelledby="cmp-empty-title">
          <h2 id="cmp-empty-title">Пока нечего сравнивать</h2>
          <p>
            На карточке товара нажмите значок со столбиками, чтобы добавить его к сравнению. Можно выбрать до{' '}
            {COMPARE_MAX} товаров.
          </p>
          <Link className="button" to="/catalog">Перейти в каталог</Link>
        </section>
      ) : (
        <section className="compare" aria-label="Таблица сравнения">
          <div className="wish-page__bar">
            <label className="compare__toggle">
              <input type="checkbox" checked={onlyDiff} onChange={(e) => setOnlyDiff(e.target.checked)} disabled={compare.length < 2} />
              Только различия
            </label>
            <button className="button button--secondary" type="button" onClick={clearCompare}>
              Очистить сравнение
            </button>
          </div>

          {compare.length < 2 && (
            <p className="compare__hint" role="status">
              Добавьте ещё хотя бы один товар из каталога, чтобы увидеть различия.
            </p>
          )}

          <div className="table-wrapper">
            <table className="compare-table">
              <caption className="visually-hidden">Сравнение выбранных товаров по характеристикам</caption>
              <thead>
                <tr>
                  <td className="compare-table__corner" />
                  {compare.map((product) => (
                    <th scope="col" key={product.id} className="compare-table__product">
                      <button
                        className="compare-table__remove"
                        type="button"
                        aria-label={`Убрать из сравнения: ${product.title}`}
                        title="Убрать из сравнения"
                        onClick={() => removeFromCompare(product.id)}
                      >
                        <CloseIcon width={16} height={16} />
                      </button>
                      <Link className="compare-table__media" to={`/product/${product.id}`}>
                        <ResponsiveImage name={product.images[0].name} alt="" sizes={SIZES.thumb} />
                      </Link>
                      <Link className="compare-table__title" to={`/product/${product.id}`}>
                        {product.title}
                      </Link>
                      <span className="compare-table__stars">
                        <Stars value={product.rating} /> <RatingValue value={product.rating} />
                      </span>
                      <CartControl product={product} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visibleRows.length === 0 && (
                  <tr>
                    <th scope="row">Различия</th>
                    <td colSpan={compare.length}>У выбранных товаров нет различий в характеристиках.</td>
                  </tr>
                )}
                {visibleRows.map((row) => (
                  <tr key={row.name} className={isDiff(row) ? 'is-diff' : undefined}>
                    <th scope="row">{row.name}</th>
                    {row.values.map((value, i) => {
                      const p = compare[i];
                      const best =
                        compare.length > 1 &&
                        ((row.name === 'Цена' && p.price === cheapest && isDiff(row)) ||
                          (row.name === 'Рейтинг' && p.rating === bestRating && isDiff(row)));
                      return (
                        <td key={p.id} className={best ? 'is-best' : undefined}>
                          {value}
                          {best && <span className="compare-table__best">{row.name === 'Цена' ? 'дешевле' : 'выше'}</span>}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </>
  );
}
