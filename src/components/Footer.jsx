import { Link } from '../router';
import { CATEGORIES } from '../data/products';
import { SITE } from '../data/site';
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, TelegramIcon, VkIcon, YoutubeIcon } from './Icons';
import { LogoMark } from './Logo';

const SOCIAL_ICONS = { vk: VkIcon, telegram: TelegramIcon, youtube: YoutubeIcon };

export default function Footer() {
  return (
    <footer className="site-footer" id="contacts">
      <div className="site-footer__inner">
        <div className="site-footer__about">
          <p className="site-logo" aria-hidden="true">
            <LogoMark />
            <span>{SITE.name}</span>
          </p>
          <p className="site-footer__lead">
            Шьём, куём и собираем снаряжение для живой истории. К каждой вещи — источник, по которому она сделана.
          </p>
        </div>

        <nav className="footer-catalog" aria-label="Каталог в подвале">
          <h2>Каталог</h2>
          <ul>
            {CATEGORIES.map((category) => (
              <li key={category.id}>
                <Link to="/catalog" state={{ category: category.id }}>
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-contacts">
          <h2>Контакты</h2>
          <ul className="footer-contacts__list">
            <li>
              <PinIcon className="footer-contacts__icon footer-contacts__icon--pin" />
              <Link to="/contacts" state={{ anchor: 'map' }}>{SITE.address}</Link>
            </li>
            <li>
              <PhoneIcon className="footer-contacts__icon footer-contacts__icon--phone" />
              <a href={SITE.phoneHref}>{SITE.phone}</a>
            </li>
            <li>
              <ClockIcon className="footer-contacts__icon footer-contacts__icon--clock" />
              <span>{SITE.hours}</span>
            </li>
            <li>
              <MailIcon className="footer-contacts__icon footer-contacts__icon--mail" />
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
          </ul>

          <ul className="footer-socials" aria-label="Мы в соцсетях">
            {SITE.socials.map((social) => {
              const Icon = SOCIAL_ICONS[social.id];
              return (
                <li key={social.id}>
                  <a
                    className="footer-socials__link"
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                  >
                    <Icon />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <p className="site-footer__bottom">
        &copy; {SITE.year} {SITE.name}. Все права защищены.
      </p>
    </footer>
  );
}
