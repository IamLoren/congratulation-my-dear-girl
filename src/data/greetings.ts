export type GreetingSlide = {
  id: string
  image: string
  alt: string
  quote: string
}

export const greetings: GreetingSlide[] = [
  {
    id: 'dawn',
    image: `${import.meta.env.BASE_URL}images/slide-1.svg`,
    alt: 'Мʼякий світанок над спокійною водою',
    quote: 'Оленочко, нехай цей рік принесе більше світла, ніж тіней — і більше тиші, в якій добре дихається.',
  },
  {
    id: 'garden',
    image: `${import.meta.env.BASE_URL}images/slide-2.svg`,
    alt: 'Квітучий сад у теплих тонах',
    quote: 'Дякую, що тримаєш якість і людей одночасно — і навіть встигаєш робити це з філіжанкою кави в руці. Це справжня суперсила.',
  },
  {
    id: 'path',
    image: `${import.meta.env.BASE_URL}images/slide-3.svg`,
    alt: 'Світла стежка серед мʼяких пагорбів',
    quote: 'Нехай попереду будуть дороги, де можна йти у своєму темпі — без гонки, з опорою під ногами.',
  },
  {
    id: 'stars',
    image: `${import.meta.env.BASE_URL}images/slide-4.svg`,
    alt: 'Нічне небо з теплими зірками',
    quote: 'Ти вмієш бачити те, що інші пропускають. Нехай і світ бачить тебе — турботливо й по-справжньому.',
  },
  {
    id: 'bloom',
    image: `${import.meta.env.BASE_URL}images/slide-5.svg`,
    alt: 'Ніжні квіти на світанку',
    quote: 'З Днем народження! Бажаю здоровʼя, тепла близьких і днів, у яких є місце для тебе самої.',
  },
]

export const carouselMeta = {
  label: 'Привітання',
  title: 'Слова, які хочу сказати',
} as const
