import { SITE } from '../data/site';

// Встроенная Яндекс Карта (виджет map-widget, без API-ключа).
// Настройки — SITE.map в data/site.js: адрес для поиска или точные координаты.
function buildLinks({ query, coords, zoom = 16 }) {
  const q = encodeURIComponent(query);
  if (coords) {
    const [lon, lat] = coords;
    return {
      embed: `https://yandex.ru/map-widget/v1/?ll=${lon}%2C${lat}&z=${zoom}&pt=${lon},${lat},pm2rdm`,
      open: `https://yandex.ru/maps/?ll=${lon}%2C${lat}&z=${zoom}&pt=${lon},${lat},pm2rdm`,
      route: `https://yandex.ru/maps/?rtext=~${lat}%2C${lon}&rtt=auto`,
    };
  }
  return {
    embed: `https://yandex.ru/map-widget/v1/?mode=search&text=${q}&z=${zoom}`,
    open: `https://yandex.ru/maps/?mode=search&text=${q}&z=${zoom}`,
    route: `https://yandex.ru/maps/?rtext=~${q}&rtt=auto`,
  };
}

export default function YandexMap() {
  const links = buildLinks(SITE.map);

  return (
    <div className="ymap">
      <div className="ymap__frame">
        <iframe
          className="ymap__iframe"
          src={links.embed}
          title={`Карта: ${SITE.address}`}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="ymap__actions">
        <a className="button" href={links.route} target="_blank" rel="noopener noreferrer">
          Построить маршрут
        </a>
        <a className="button button--secondary" href={links.open} target="_blank" rel="noopener noreferrer">
          Открыть в Яндекс Картах
        </a>
      </div>
    </div>
  );
}
