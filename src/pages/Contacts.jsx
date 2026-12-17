import { Link } from '../router';
import Breadcrumbs from '../components/Breadcrumbs';
import { AnchorLink } from '../components/Links';
import YandexMap from '../components/YandexMap';
<<<<<<< HEAD
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, TelegramIcon, VkIcon, YoutubeIcon } from '../components/Icons';
=======
>>>>>>> 33b54df94993848eb6c9581bbd24d2a82b99dbe3
import { SITE } from '../data/site';

const SOCIAL_ICONS = { vk: VkIcon, telegram: TelegramIcon, youtube: YoutubeIcon };
import { usePageTitle } from '../hooks/usePageTitle';

export default function Contacts() {
  usePageTitle('Контакты', `Телефон, e-mail, адрес и часы работы магазина «${SITE.name}».`);

  return (
    <>
      <Breadcrumbs items={[{ label: 'Контакты' }]} />

      <section className="section">
        <h1>Контакты</h1>
        <p>Заходите в мастерскую, звоните или пишите: отвечаем на вопросы о снаряжении, образцах и выезде на фестивали.</p>

        <ul className="contact-cards">
          <li>
            <span className="contact-cards__icon contact-cards__icon--accent"><PinIcon width={28} height={28} /></span>
            <div>
              <span className="contact-cards__label">Адрес</span>
              <a className="contact-cards__value" href="#map">{SITE.address}</a>
            </div>
          </li>
          <li>
            <span className="contact-cards__icon contact-cards__icon--accent"><PhoneIcon width={28} height={28} /></span>
            <div>
              <span className="contact-cards__label">Номер телефона</span>
              <a className="contact-cards__value" href={SITE.phoneHref}>{SITE.phone}</a>
            </div>
          </li>
          <li>
            <span className="contact-cards__icon"><ClockIcon width={28} height={28} /></span>
            <div>
              <span className="contact-cards__label">Время работы</span>
              <span className="contact-cards__value">{SITE.hours}</span>
            </div>
          </li>
          <li>
            <span className="contact-cards__icon"><MailIcon width={28} height={28} /></span>
            <div>
              <span className="contact-cards__label">Почта</span>
              <a className="contact-cards__value" href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </div>
          </li>
          <li className="contact-cards__wide">
            <div>
              <span className="contact-cards__label">Мы в соцсетях</span>
              <ul className="contact-socials">
                {SITE.socials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.id];
                  return (
                    <li key={social.id}>
                      <a className="contact-socials__link" href={social.href} target="_blank" rel="noopener noreferrer">
                        <Icon width={26} height={26} />
                        <span>{social.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </li>
        </ul>
      </section>

      <section className="section" id="map" aria-labelledby="map-title">
        <h2 id="map-title">Как нас найти</h2>
        <p>{SITE.address}. Откройте маршрут в Яндекс Картах, чтобы добраться пешком, на машине или на транспорте.</p>
        <YandexMap />
      </section>

      <section className="section" id="feedback">
        <h2>Написать нам</h2>
        <p>
          Быстрее всего ответим в чате — кнопка в правом нижнем углу. Чтобы сделать заказ, откройте каталог или
          нажмите «Заказать» на карточке товара. Для заявки от клуба или музея напишите на почту: пришлём коммерческое предложение. Ответы на частые вопросы собраны на главной странице.
        </p>
        <div className="cta-box__actions">
          <Link className="button" to="/catalog">Перейти в каталог</Link>
          <AnchorLink className="button button--secondary" anchor="faq">Вопросы и ответы</AnchorLink>
        </div>
      </section>
    </>
  );
}
