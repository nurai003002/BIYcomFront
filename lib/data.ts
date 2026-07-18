import type { Building, Solution, Testimonial, NewsItem, Stat } from './types'

/**
 * Static fallback content. Used when the API is unreachable so the page
 * always renders. `solutions` and `gallery` are presentational and live
 * only here (not in the API).
 */

export const fallbackBuildings: Building[] = [
  {
    id: 'garmonia',
    name: 'ЖК «Гармония»',
    location: 'г. Бишкек',
    eta: '10 мин до центра',
    price: 'от 62 000 сом/м²',
    rooms: '1–4 комнатные',
    status: 'Строится',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=75',
  },
  {
    id: 'frunze-176',
    name: 'ЖД «Фрунзе 176»',
    location: 'ЦУМ',
    eta: '15 мин до центра',
    price: 'от 74 000 сом/м²',
    rooms: 'Студии и 1–3 комнатные',
    status: 'Старт продаж',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=75',
  },
]

export const solutions: Solution[] = [
  { id: 'rassrochka', title: 'Рассрочка до 30 месяцев', text: 'Гибкий график платежей без переплат и скрытых комиссий.', icon: 'calendar' },
  { id: 'vznos', title: 'Первоначальный взнос от 15%', text: 'Начните покупку квартиры с небольшого стартового взноса.', icon: 'percent' },
  { id: 'barter', title: 'Бартер квартиры на автомобиль', text: 'Обменяйте своё авто на квадратные метры в новом доме.', icon: 'car' },
  { id: 'ipoteka', title: 'Ипотека от банков-партнёров', text: 'Одобрение по льготным ставкам от ведущих банков.', icon: 'bank' },
]

export const fallbackTestimonials: Testimonial[] = [
  { id: 't1', name: 'Эраилова А.', role: 'Владелец квартиры', avatar: 'https://i.pravatar.cc/96?img=47', rating: 5, text: 'Купили квартиру в BIY.COM без лишних переживаний. Менеджеры подробно объяснили каждый этап и помогли с оформлением рассрочки.' },
  { id: 't2', name: 'Исаева А.', role: 'Владелец квартиры', avatar: 'https://i.pravatar.cc/96?img=32', rating: 5, text: 'Наши мечты сбылись — своя квартира в новом ЖК. Спасибо команде за поддержку и честный подход на всех этапах сделки.' },
  { id: 't3', name: 'Галина Асеева', role: 'Владелец квартиры', avatar: 'https://i.pravatar.cc/96?img=45', rating: 5, text: 'Наш дом строится прямо на глазах. Очень удобно следить за ходом работ и быть уверенным в сроках сдачи объекта.' },
  { id: 't4', name: 'Урустаева В.', role: 'Владелец квартиры', avatar: 'https://i.pravatar.cc/96?img=24', rating: 5, text: 'Отличная команда и прозрачные условия. Всё прошло гладко: от выбора планировки до получения ключей от квартиры.' },
]

export const fallbackNews: NewsItem[] = [
  { id: 'n1', title: 'BIY.COM провёл детский футбольный турнир для жителей', tag: 'Мероприятия', date: '2026-07-12', image: 'https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?auto=format&fit=crop&w=700&q=75' },
  { id: 'n2', title: 'Благотворительность: помогаем детям вместе', tag: 'Общество', date: '2026-06-28', image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=700&q=75' },
  { id: 'n3', title: 'Чемпионат мира по футболу 2026: расписание матчей', tag: 'Спорт', date: '2026-06-15', image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=700&q=75' },
  { id: 'n4', title: 'Строительный завод BIY.COM — уникальный спонсор трансляций FIFA', tag: 'Компания', date: '2026-06-03', image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=75' },
]

export const gallery: string[] = [
  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=75',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=75',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=75',
  'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=600&q=75',
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&q=75',
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=75',
]

export const stats: Stat[] = [
  { value: '12+', label: 'жилых комплексов' },
  { value: '1000+', label: 'счастливых семей' },
  { value: '15 лет', label: 'на рынке недвижимости' },
]
