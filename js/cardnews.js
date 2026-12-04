const graphicList = document.querySelector('#graphic .graphic_wrap');
const cardnewsDialog = document.querySelector('#cardnews_dialog');
const cardnewsTitle = cardnewsDialog.querySelector('#cardnews_title');
const cardnewsSlider = cardnewsDialog.querySelector('.cardnews_slider');
const cardnewsSlides = cardnewsSlider.querySelector('.swiper-wrapper');
let cardnewsSwiper;
let cardnewsTrigger;

graphicList.addEventListener('click', (event) => {
  const card = event.target.closest('.cardnews_card');
  if (!card || !event.target.closest('.graphic_img')) return;

  event.preventDefault();
  if (cardnewsDialog.open) return;

  const images = card.querySelector('.cardnews_images')?.content.querySelectorAll('img');
  if (!images?.length) return;

  cardnewsTrigger = card.querySelector('.cardnews_open');
  cardnewsTitle.textContent = card.querySelector('.text_wrap .text p').textContent;

  const slides = Array.from(images, (image) => {
    const slide = document.createElement('div');
    slide.className = 'swiper-slide';

    if (image.getAttribute('src') || image.getAttribute('srcset')) {
      slide.append(image.cloneNode(true));
    } else {
      const placeholder = document.createElement('span');
      placeholder.className = 'cardnews_slide_placeholder';
      placeholder.textContent = image.alt;
      slide.append(placeholder);
    }

    return slide;
  });

  cardnewsSwiper?.destroy(true, true);
  cardnewsSlides.replaceChildren(...slides);
  cardnewsDialog.showModal();

  cardnewsSwiper = new Swiper(cardnewsSlider, {
    navigation: {
      prevEl: cardnewsDialog.querySelector('.cardnews_prev'),
      nextEl: cardnewsDialog.querySelector('.cardnews_next'),
    },
    pagination: {
      el: cardnewsDialog.querySelector('.cardnews_count'),
      type: 'fraction',
    },
    keyboard: {
      enabled: true,
      pageUpDown: false,
    },
    a11y: {
      prevSlideMessage: '이전 장',
      nextSlideMessage: '다음 장',
    },
  });
});

cardnewsDialog.addEventListener('click', (event) => {
  if (event.target === cardnewsDialog) cardnewsDialog.close();
});

cardnewsDialog.addEventListener('close', () => {
  if (cardnewsDialog.open) return;
  cardnewsSwiper?.destroy(true, true);
  cardnewsSwiper = null;
  cardnewsSlides.replaceChildren();
  cardnewsTrigger?.focus({ preventScroll: true });
});
