# 몽글이 브랜드 제작소

작은 가게의 캐릭터, 로고, 홍보 영상을 만들어 주는 서비스를 소개하는 페이지입니다. **연습용입니다. 상호와 가격은 정해지지 않았고 실제 주문은 받지 않습니다.**

### 바로 가기: https://jinharang.github.io/mongle-studio/

![연잎 위에 앉은 개구리 인형 몽글이와 가게 이름 팻말, 캐릭터를 꾸미는 단추](docs/hero.jpg)

## 해 볼 수 있는 것

- **캐릭터 만들기**: 동물 4가지, 색 6가지, 머리 장식 6가지를 고르고 가게 이름을 적습니다. 고른 내용은 이 브라우저에만 저장됩니다.
- **우리 가게 그림책**: 만든 캐릭터가 주인공인 책 5장을 끌거나 눌러서 넘깁니다.
- **간판 미리보기**: 간판, 봉투, 명함에 캐릭터와 가게 이름을 얹어 봅니다.
- **샘플**: 돋보기로 굿즈와 로고를 크게 보고, 영상 6편을 큰 창에서 봅니다.
- **가격 계산**: 고른 상품이 주문서에 적히고, 문의 내용을 복사할 수 있습니다.
- **배경**: 소품을 누르면 움직이고, 밤 풍경으로 바꿀 수 있습니다.

## 몽글이 영상

| 소개 (50초) | 날씨 · 낮 (15초) | 날씨 · 밤 (15초) | 날씨 · 눈 (15초) |
| --- | --- | --- | --- |
| [![몽글이 소개 영상](img/v-char.webp)](https://jinharang.github.io/mongle-studio/video/mongle.mp4) | [![몽글이 날씨 낮 영상](img/v-weather.webp)](https://jinharang.github.io/mongle-studio/video/weather.mp4) | [![몽글이 날씨 밤 영상](img/v-weather-night.webp)](https://jinharang.github.io/mongle-studio/video/weather-night.mp4) | [![몽글이 날씨 눈 영상](img/v-weather-snow.webp)](https://jinharang.github.io/mongle-studio/video/weather-snow.mp4) |

[굿즈 광고 (19초)](https://jinharang.github.io/mongle-studio/video/mongle-ad.mp4)와 [카드뉴스 (15초)](https://jinharang.github.io/mongle-studio/video/card.mp4)도 있습니다. 날씨 낮 영상은 2026년 12월 29일 낮 12시 8분 서울시청 날씨이고, 밤과 눈 영상은 지어낸 예시입니다.

## 내 컴퓨터에서 보기

설치할 것은 없습니다. 이 폴더에서 `python -m http.server 8080`을 실행하고 http://localhost:8080 을 엽니다. `main`에 올리면 GitHub Pages가 사이트에 자동으로 반영합니다.

## 파일

| 위치 | 내용 |
| --- | --- |
| `index.html`, `style.css` | 페이지와 디자인 |
| `app.js` | 고르기, 가격 계산, 주문서, 저장 |
| `maker.js`, `mongle.js` | 캐릭터 조합과 첫 화면의 3D 연못, 인형 그림 |
| `scenes.js`, `img/p/` | 구역마다의 배경과 소품 그림 |
| `play.js` | 그림책, 밤 풍경, 돋보기, 영상 창, 말 걸기 |
| `video/` | 몽글이 영상 6편: 소개, 굿즈 광고, 카드뉴스, 날씨(낮, 밤, 눈) |

## 출처와 라이선스

- 3D 연못: [three.js](https://threejs.org) 0.160.0 ([MIT](lib/three-LICENSE.txt))
- 글꼴: Jua, Noto Sans KR (Google Fonts, SIL OFL 1.1)
- 샘플 영상: [Remotion](https://www.remotion.dev)으로 만들었습니다. 굿즈 광고의 상품 넘김 효과는 [Swiper](https://swiperjs.com)(MIT, Copyright (c) 2019 Vladimir Kharlampidi)의 코드를 고쳐 썼습니다.
- 날씨 영상의 데이터: [OpenWeather](https://openweathermap.org/), [Open-Meteo](https://open-meteo.com/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). 영상 소스는 [Weather-Lab](https://github.com/JinHarang/Weather-Lab)에 있습니다.
- 몽글이와 달몽이 로고, 굿즈 이미지는 이 프로젝트의 이미지 파일입니다. 굿즈는 실제 제품이 아닌 예시이고, 영상 속 제품과 할인율도 가상입니다.
- 곰, 토끼, 고양이, 머리 장식, 배경 소품은 이 페이지를 위해 코드로 새로 그렸습니다.
