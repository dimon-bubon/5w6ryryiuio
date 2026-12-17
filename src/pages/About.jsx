import { Link } from '../router';
import Breadcrumbs from '../components/Breadcrumbs';
import { AnchorLink } from '../components/Links';
import { products } from '../data/products';
import { SITE } from '../data/site';
import { usePageTitle } from '../hooks/usePageTitle';

export default function About() {
  usePageTitle('О нас', `${SITE.name} — мастерская и магазин снаряжения для реконструкторов, музеев и коллекционеров.`);

  return (
    <>
      <Breadcrumbs items={[{ label: 'О нас' }]} />

      <section className="hero">
        <h1>О нас</h1>
        <p className="page-lead">
          «{SITE.name}» — мастерская и магазин для тех, кто воссоздаёт эпоху 1805–1815 годов. Мы делаем вещи, которые
          не стыдно показать рядом с музейным экспонатом, и объясняем, откуда взят каждый размер и материал.
        </p>
      </section>

      <section className="section" id="who">
        <h2>Кто мы</h2>
        <p>
          Мы работаем с реконструкторами, музейными сотрудниками и коллекционерами. Выкройки и размеры снимаем с
          сохранившихся образцов, ткани подбираем по составу и плотности, а детали куём и шьём вручную.
        </p>
        <p>
          Если источник надёжен, мы указываем его в карточке. Если в реконструкции есть допущение, пишем об этом прямо:
          так проще выбрать вещь под ваш уровень и задачу, будь то фестиваль или экспозиция.
        </p>
      </section>

      <section className="section" id="numbers" aria-labelledby="numbers-title">
        <h2 id="numbers-title">«{SITE.name}» в цифрах</h2>
        <ul className="stats">
          <li className="stats__item">
            <span className="stats__value">{products.length}</span>
            <span className="stats__label">позиций в каталоге</span>
          </li>
          <li className="stats__item">
            <span className="stats__value">2 дня</span>
            <span className="stats__label">на отправку вещей из наличия</span>
          </li>
          <li className="stats__item">
            <span className="stats__value">1–2 дня</span>
            <span className="stats__label">доставка по Москве</span>
          </li>
          <li className="stats__item">
            <span className="stats__value">6–8 недель</span>
            <span className="stats__label">на пошив мундира по мерке</span>
          </li>
        </ul>
      </section>

      <section className="section" id="principles">
        <h2>Наши принципы</h2>

        <div className="advantages">
          <div className="advantages__item">
            <h3>Аутентичность</h3>
            <p>К вещи прилагаем образец и источник, а при сомнениях честно отмечаем допущение.</p>
          </div>
          <div className="advantages__item">
            <h3>Честные описания</h3>
            <p>Пишем материал, размеры и вес, а отзывы покупателей показываем как есть.</p>
          </div>
          <div className="advantages__item">
            <h3>Помощь с выбором</h3>
            <p>Подскажем, что нужно под ваш полк, эпоху и бюджет, в чате или по телефону.</p>
          </div>
        </div>
      </section>

      <section className="section" id="how" aria-labelledby="how-title">
        <h2 id="how-title">Как мы работаем</h2>
        <ol className="steps">
          <li className="steps__item">
            <h3 className="steps__title">Вы выбираете</h3>
            <p className="steps__text">Добавьте товары в корзину или нажмите «Заказать» на карточке.</p>
          </li>
          <li className="steps__item">
            <h3 className="steps__title">Мы подтверждаем</h3>
            <p className="steps__text">Администратор позвонит, уточнит детали заказа и способ получения.</p>
          </li>
          <li className="steps__item">
            <h3 className="steps__title">Отправляем заказ</h3>
            <p className="steps__text">Вещи из наличия отправляем в течение двух дней, пошив и выезды назначаем на удобную дату.</p>
          </li>
          <li className="steps__item">
            <h3 className="steps__title">Остаёмся на связи</h3>
            <p className="steps__text">Подскажем, как ухаживать за вещью, и поможем, если что-то пойдёт не так.</p>
          </li>
        </ol>
      </section>

      <aside className="aside-info">
        <h2>Остались вопросы?</h2>
        <p>Ответы на самые частые вопросы собраны на главной странице. Если не нашли свой — напишите нам.</p>
        <div className="cta-box__actions">
          <AnchorLink className="button" anchor="faq">Вопросы и ответы</AnchorLink>
          <Link className="button button--secondary" to="/contacts">Контакты</Link>
        </div>
      </aside>
    </>
  );
}
