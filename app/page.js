'use client';

import { useState } from 'react';

export default function Home() {
  const [selectedIdea, setSelectedIdea] = useState(null);

  const ideas = [
    {
      id: 1,
      title: "Скриншот выигрыша",
      visual: "Реальный скриншот телефона с уведомлением о выигрыше ₽450,000 в Столото. На экране видны логотипы Гослото 6/45 и Рапидо. Палец касается кнопки «Вывести деньги».",
      text: "Вчера в 23:47 я выиграл. Ты следующий?",
      trigger: "Доказательство + Простота действия",
      hook: "FOMO + Социальное доказательство"
    },
    {
      id: 2,
      title: "Время тикает",
      visual: "Крупным планом телефон в руке. На экране горят логотипы топ-5 лотерей (Гослото, Рапидо, Жилищная) с таймером розыгрыша «00:14:23». Большая зелёная кнопка «ИГРАТЬ СЕЙЧАС».",
      text: "Розыгрыш через 14 минут. Сыграл за 30 секунд.",
      trigger: "Срочность + Лёгкость входа",
      hook: "Дефицит времени"
    },
    {
      id: 3,
      title: "От установки до выигрыша",
      visual: "Три телефона рядом показывают процесс: 1) иконка приложения, 2) экран выбора лотереи с логотипами, 3) анимация падающих денег ₽127,000. Стрелки между экранами. Всё за 8 секунд видео.",
      text: "Установил → Выбрал Гослото → Выиграл 127К",
      trigger: "Визуальная простота пути",
      hook: "Мгновенный результат"
    },
    {
      id: 4,
      title: "Реальные люди реальные деньги",
      visual: "Коллаж из 6 селфи обычных людей (25-55 лет) с их телефонами. На каждом экране видны логотипы лотерей и суммы выигрышей от ₽15,000 до ₽890,000. Подпись: имя + город.",
      text: "Москва, Казань, Сочи. Они играют каждый день.",
      trigger: "Социальное доказательство × 6",
      hook: "Свои парни выигрывают"
    },
    {
      id: 5,
      title: "Одно касание",
      visual: "Макро-съёмка большого пальца, нажимающего на экран с логотипом Столото. Экран показывает «Билет куплен» с чеком на ₽100 и потенциальным выигрышем ₽250,000,000 в Гослото 5/36.",
      text: "1 тап = шанс на 250 миллионов. Сейчас.",
      trigger: "Минимальное усилие максимальная награда",
      hook: "Физическая лёгкость"
    },
    {
      id: 6,
      title: "Пока ты думал",
      visual: "Сплит-скрин: слева парень листает соцсети, справа другой покупает билет Рапидо. Через 3 секунды справа всплывает «ВЫ ВЫИГРАЛИ ₽85,000». Слева тот же мем.",
      text: "Он думал 3 дня. Этот сыграл за 3 секунды и выиграл.",
      trigger: "Сравнение + Упущенная выгода",
      hook: "Не будь тем кто думает"
    },
    {
      id: 7,
      title: "Уведомление счастья",
      visual: "Экран блокировки iPhone с 15 пропущенными уведомлениями. Топовое красное: «Столото: Вы выиграли ₽1,200,000 в Гослото 7/49!» Время 07:23. Батарея 12%.",
      text: "Лучшее утро начинается с этого уведомления.",
      trigger: "Эмоция пробуждения",
      hook: "Визуализация мечты"
    },
    {
      id: 8,
      title: "Розыгрыш идёт прямо сейчас",
      visual: "Вид сверху на стол: чашка кофе, ноутбук, телефон с открытым приложением. На экране видео-трансляция розыгрыша лотереи с вращающимся барабаном и логотипом Гослото. Внизу кнопка «Мои билеты: 3».",
      text: "Смотришь розыгрыш. Твои билеты в игре. Сердце бьётся.",
      trigger: "Момент азарта в реальном времени",
      hook: "Партисипация в событии"
    },
    {
      id: 9,
      title: "Чек выигрыша",
      visual: "Фото настоящего чека из приложения на весь экран. Чётко видны: дата, время, логотипы лотерей (Жилищная + Рапидо), ставка ₽200, выигрыш ₽340,000. Внизу статус «Деньги на карте через 2 минуты».",
      text: "Это не скриншот из интернета. Это чек Андрея из Омска.",
      trigger: "Аутентичность документа",
      hook: "Реальность без прикрас"
    },
    {
      id: 10,
      title: "Играет твой сосед",
      visual: "Скриншот карты России с точками активности в реальном времени. Над городами всплывают: «Москва: выигрыш ₽45К», «Екб: билет куплен», «СПб: выигрыш ₽120К». Логотипы лотерей над каждым городом. Счётчик: «Сейчас играют: 28,479».",
      text: "Пока ты читаешь 28 тысяч человек уже играют.",
      trigger: "Массовость + Активность сейчас",
      hook: "Ты последний кто не в игре"
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <header style={{
          textAlign: 'center',
          marginBottom: '50px',
          color: 'white'
        }}>
          <h1 style={{
            fontSize: '48px',
            fontWeight: '800',
            marginBottom: '10px',
            textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
          }}>
            10 Креативных Идей для Рекламы Онлайн Лото
          </h1>
          <p style={{
            fontSize: '20px',
            opacity: '0.95',
            fontWeight: '500'
          }}>
            Конкретика. Триггеры. Без абстракций.
          </p>
        </header>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '30px',
          marginBottom: '40px'
        }}>
          {ideas.map((idea) => (
            <div
              key={idea.id}
              onClick={() => setSelectedIdea(selectedIdea === idea.id ? null : idea.id)}
              style={{
                background: 'white',
                borderRadius: '16px',
                padding: '30px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                transform: selectedIdea === idea.id ? 'scale(1.02)' : 'scale(1)',
                boxShadow: selectedIdea === idea.id
                  ? '0 20px 60px rgba(0,0,0,0.3)'
                  : '0 10px 30px rgba(0,0,0,0.2)',
                border: selectedIdea === idea.id ? '3px solid #667eea' : '3px solid transparent'
              }}
            >
              <div style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                padding: '8px 16px',
                borderRadius: '8px',
                display: 'inline-block',
                fontSize: '14px',
                fontWeight: '700',
                marginBottom: '15px'
              }}>
                ИДЕЯ #{idea.id}
              </div>

              <h2 style={{
                fontSize: '24px',
                fontWeight: '700',
                marginBottom: '20px',
                color: '#1a202c'
              }}>
                {idea.title}
              </h2>

              <div style={{
                background: '#f7fafc',
                padding: '20px',
                borderRadius: '12px',
                marginBottom: '15px',
                border: '2px solid #e2e8f0'
              }}>
                <div style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#667eea',
                  marginBottom: '8px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>
                  📱 Визуал
                </div>
                <p style={{
                  fontSize: '15px',
                  lineHeight: '1.6',
                  color: '#2d3748',
                  margin: 0
                }}>
                  {idea.visual}
                </p>
              </div>

              <div style={{
                background: '#fffbeb',
                padding: '20px',
                borderRadius: '12px',
                marginBottom: '15px',
                border: '2px solid #fcd34d'
              }}>
                <div style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#d97706',
                  marginBottom: '8px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>
                  💬 Текст
                </div>
                <p style={{
                  fontSize: '16px',
                  lineHeight: '1.5',
                  color: '#1a202c',
                  fontWeight: '600',
                  margin: 0
                }}>
                  {idea.text}
                </p>
              </div>

              <div style={{
                display: 'flex',
                gap: '10px',
                flexWrap: 'wrap'
              }}>
                <div style={{
                  background: '#dcfce7',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: '#166534',
                  border: '1px solid #86efac'
                }}>
                  🎯 {idea.trigger}
                </div>
                <div style={{
                  background: '#fee2e2',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: '#991b1b',
                  border: '1px solid #fca5a5'
                }}>
                  🔥 {idea.hook}
                </div>
              </div>
            </div>
          ))}
        </div>

        <footer style={{
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(10px)',
          padding: '30px',
          borderRadius: '16px',
          textAlign: 'center',
          color: 'white'
        }}>
          <h3 style={{
            fontSize: '24px',
            fontWeight: '700',
            marginBottom: '15px'
          }}>
            Ключевые Принципы
          </h3>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '20px',
            flexWrap: 'wrap',
            fontSize: '15px'
          }}>
            <div style={{
              background: 'rgba(255,255,255,0.2)',
              padding: '12px 20px',
              borderRadius: '8px',
              fontWeight: '600'
            }}>
              ✅ Покажи, не рассказывай
            </div>
            <div style={{
              background: 'rgba(255,255,255,0.2)',
              padding: '12px 20px',
              borderRadius: '8px',
              fontWeight: '600'
            }}>
              ✅ Реальные люди, реальные выигрыши
            </div>
            <div style={{
              background: 'rgba(255,255,255,0.2)',
              padding: '12px 20px',
              borderRadius: '8px',
              fontWeight: '600'
            }}>
              ✅ Логотипы лотерей на первом плане
            </div>
            <div style={{
              background: 'rgba(255,255,255,0.2)',
              padding: '12px 20px',
              borderRadius: '8px',
              fontWeight: '600'
            }}>
              ✅ Простота → Азарт → Выигрыш
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
