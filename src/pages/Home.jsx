import { Link } from '../router';
import { AnchorLink } from '../components/Links';
import ProductCard from '../components/ProductCard';
import { CATEGORIES, getProduct, products } from '../data/products';
import { SITE } from '../data/site';
import { usePageTitle } from '../hooks/usePageTitle';
import { withCount } from '../utils/format';

const IMAGES = './images';

// Что показываем в блоке «Популярное»
const POPULAR_IDS = ['uniform-buttons', 'arms-musket', 'service-field'];

const CATEGORY_TEXT = {
  uniform: 'Мундиры, пуговицы, галстуки',
  arms: 'Макеты ружей, клинки, лядунки',
  kit: 'Палатки, фляги, котелки',
  services: 'Консультации, школа, выезд',
};

// Кампании идут по датам, поэтому здесь действительно последовательность
const CAMPAIGNS = [
  {
    date: '2 декабря 1805',
    place: 'Аустерлиц',
    text: 'Декабрьский бивак требует плотных тканей и хорошей палатки. Подберём лён, сукно и амуницию, которые держат холод.',
  },
  {
    date: '7 сентября 1812',
    place: 'Бородино',
    text: 'Главный фестиваль русских клубов. Тёмно-зелёное сукно мундиров, лядунки, фляги и всё для строя. Шьём под ваш полк.',
  },
  {
    date: '18 июня 1815',
    place: 'Ватерлоо',
    text: 'Дождь, грязь и плотный строй. Крепкая кожа, надёжные пуговицы и снаряжение, которое переживёт полевую неделю.',
  },
];

// Вопросы и ответы — данными, а не копированием <details> много раз
const FAQ = [
  {
    q: 'Как оформить заказ?',
    a: (
      <>
        Добавьте товары в <Link to="/cart">корзину</Link> и нажмите «Оформить заказ» либо нажмите «Заказать» на
        карточке товара. Укажите контакты и способ получения — администратор подтвердит заказ по телефону.
      </>
    ),
  },
  {
    q: 'Насколько точны ваши вещи?',
    a: 'Каждая вещь сделана по музейному образцу или документированной реконструкции. В карточке указаны эпоха, материал и образец, а для сложных вещей прилагается заключение со ссылками на источники. Если где-то есть допущение, мы пишем об этом прямо.',
  },
  {
    q: 'Можно ли сшить мундир под свой полк?',
    a: 'Да. Оставьте заявку на мундир, пришлите источники по вашему полку, и мы согласуем крой, сукно и отделку. Работа занимает 6–8 недель, цену называем после уточнения деталей.',
  },
  {
    q: 'Вы продаёте боевое оружие?',
    a: 'Нет. В каталоге только макеты без боевого механизма и клинки без заточки: для строя, церемоний и экспозиции. По оформлению разрешений для клубов, которые стреляют холостыми, консультируем отдельно.',
  },
  {
    q: 'Сколько стоит доставка и как быстро приходит заказ?',
    a: (
      <>
        Вещи из наличия отправляем в течение двух дней. По Москве курьер привозит заказ за 1–2 рабочих дня, а от{' '}
        {SITE.freeDeliveryFrom} руб. доставка бесплатная. Все способы, сроки и цены — на странице{' '}
        <Link to="/delivery">«Доставка и оплата»</Link>.
      </>
    ),
  },
  {
    q: 'Как оплатить заказ?',
    a: 'Оплатить можно при получении картой или наличными, онлайн банковской картой или по счёту — для клубов, музеев и организаций.',
  },
  {
    q: 'Можно ли оформить заказ от клуба или музея?',
    a: 'Да. Напишите на почту: пришлём коммерческое предложение, выставим счёт и согласуем партию по единому образцу для взвода или экспозиции. Для постоянных заказчиков предусмотрены скидки.',
  },
  {
    q: 'Можно ли вернуть товар?',
    a: (
      <>
        Снаряжение и амуницию можно вернуть в течение 14 дней, если они не использовались. Мундиры и вещи по
        индивидуальным меркам возврату не подлежат, но при браке мы переделаем их бесплатно. Подробности в разделе{' '}
        <AnchorLink to="/delivery" anchor="returns">«Возврат и обмен»</AnchorLink>.
      </>
    ),
  },
  {
    q: 'Как связаться с магазином?',
    a: (
      <>
        Напишите в чат (кнопка в правом нижнем углу), позвоните по телефону {SITE.phone} или напишите на{' '}
        {SITE.email}. Мы на связи {SITE.hours}. Все контакты — на странице <Link to="/contacts">«Контакты»</Link>.
      </>
    ),
  },
];

export default function Home() {
  usePageTitle('', SITE.description);
  const popular = POPULAR_IDS.map(getProduct).filter(Boolean);

  return (
    <>
      <section className="hero hero--with-media">
        <div className="hero__content">
          <p className="hero__eyebrow">Реконструкция эпохи 1805–1815</p>
          <h1 className="hero__title">Снаряжение, которое выдержит взгляд историка</h1>
          <p>
            Мундиры, амуниция, макеты оружия и быт бивака по музейным образцам. Для клубов, участников фестивалей
            в Бородине, Аустерлице и Ватерлоо, музеев и коллекционеров. Доставка по всей России.
          </p>
          <div className="hero__actions">
            <Link className="button" to="/catalog">
              Смотреть каталог
            </Link>
            <Link className="button button--secondary" to="/catalog" state={{ category: 'services' }}>
              Заказать консультацию
            </Link>
          </div>
        </div>

        {/* <picture>: для каждого размера экрана — свой кадр (WebP и запасной JPEG) */}
        <picture className="hero__media">
          <source media="(min-width: 1200px)" srcSet={`${IMAGES}/hero-desktop.webp`} type="image/webp" />
          <source media="(min-width: 1200px)" srcSet={`${IMAGES}/hero-desktop.jpg`} type="image/jpeg" />
          <source media="(min-width: 768px)" srcSet={`${IMAGES}/hero-tablet.webp`} type="image/webp" />
          <source media="(min-width: 768px)" srcSet={`${IMAGES}/hero-tablet.jpg`} type="image/jpeg" />
          <source srcSet={`${IMAGES}/hero-mobile.webp`} type="image/webp" />
          <img
            className="hero__image"
            src={`${IMAGES}/hero-mobile.jpg`}
            alt="Треуголка, барабан и скрещённые сабли на светлом фоне"
            width="640"
            height="360"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </section>

      <section className="section" id="categories" aria-labelledby="categories-title">
        <h2 id="categories-title">Каталог</h2>
        <ul className="categories">
          {CATEGORIES.map((category) => {
            const count = products.filter((product) => product.category === category.id).length;
            return (
              <li key={category.id}>
                <Link className="category-tile" to="/catalog" state={{ category: category.id }}>
                  <span className="category-tile__title">{category.label}</span>
                  <span className="category-tile__text">{CATEGORY_TEXT[category.id]}</span>
                  <span className="category-tile__count">{withCount(count, ['позиция', 'позиции', 'позиций'])}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="section" id="campaigns" aria-labelledby="campaigns-title">
        <h2 id="campaigns-title">Три поля, три кампании</h2>
        <ol className="campaigns">
          {CAMPAIGNS.map((item) => (
            <li className="campaigns__item" key={item.place}>
              <span className="campaigns__date">{item.date}</span>
              <h3 className="campaigns__place">{item.place}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
        <p className="section__more">
          <Link className="button button--secondary" to="/catalog">Собрать комплект</Link>
        </p>
      </section>

      <section className="section" id="popular">
        <h2>Популярное</h2>

        <div className="products-grid">
          {popular.map((product) => (
            <ProductCard key={product.id} product={product} orderMode="dialog" />
          ))}
        </div>

        <p className="section__more">
          <Link className="button button--secondary" to="/catalog">
            Весь каталог — {withCount(products.length, ['позиция', 'позиции', 'позиций'])}
          </Link>
        </p>
      </section>

      <section className="section" id="advantages">
        <h2>Почему «{SITE.name}»</h2>

        <div className="advantages">
          <div className="advantages__item">
            <h3>Источник к каждой вещи</h3>
            <p>В карточке указаны эпоха, материал и образец. Если есть допущение, пишем об этом прямо.</p>
          </div>
          <div className="advantages__item">
            <h3>Для клубов и музеев</h3>
            <p>Выставляем счёт, согласуем партии и шьём по единому образцу для взвода или экспозиции.</p>
          </div>
          <div className="advantages__item">
            <h3>Подскажем, с чего начать</h3>
            <p>Подберём комплект под полк, эпоху и бюджет — в чате или по телефону.</p>
          </div>
        </div>
      </section>

      <section className="section faq" id="faq" aria-labelledby="faq-title">
        <div className="faq__layout">
          <div className="faq__intro">
            <h2 id="faq-title">Вопросы и ответы</h2>
            <p>Собрали ответы на вопросы, которые покупатели задают чаще всего. Не нашли свой — напишите нам.</p>
            <div className="cta-box__actions">
              <Link className="button" to="/contacts">Задать вопрос</Link>
              <Link className="button button--secondary" to="/delivery">Доставка и оплата</Link>
            </div>
          </div>

          <div className="faq__list">
            {FAQ.map((item, index) => (
              <details className="faq__item" name="faq" key={item.q} open={index === 0}>
                <summary className="faq__question">{item.q}</summary>
                <div className="faq__answer">
                  <p>{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <h2>О нас</h2>
        <p>
          «{SITE.name}» — мастерская и магазин для тех, кто воссоздаёт прошлое всерьёз. Мы шьём мундиры, куём
          и собираем снаряжение по музейным образцам и честно говорим, где источник надёжен, а где есть допущение.
          Для тех, кто только начинает, проводим занятия и консультации.
        </p>
        <p>
          <Link to="/about">Подробнее о магазине</Link>
        </p>
      </section>
    </>
  );
}
