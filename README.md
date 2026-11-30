# 살림판정단 · 공식 링크 허브

매일 쓰는 살림템, 15초로 사도 되는지 판정합니다.

- 페이지: https://flylhs83-glitch.github.io/sallimpanjeongdan/
- 유튜브: https://www.youtube.com/@sallimpanjeongdan
- 인스타그램: https://www.instagram.com/sallimpanjeongdan/

## 새 상품 추가하는 법

`products.js` 맨 위 배열에 객체 한 줄만 추가하면 페이지에 바로 반영됩니다.
화면은 `ep` 번호가 큰 순서(최신순)로 자동 정렬되고, 가장 큰 번호에 `NEW` 표시가 붙습니다.

```js
{ ep: 2, name: "상품명", verdict: "good", price: "1만 원대", tags: ["문 닫고 사용 가능"], note: "한두 줄 설명", link: "https://naver.me/...", blog: "https://blog.naver.com/...", video: "", date: "2026-12-05" },
```

- `verdict` : `"good"` = 사도 됨 / `"bad"` = 말아야 함
- `link`·`blog`·`video` 는 비우면 해당 버튼이 자동으로 숨겨집니다.

## 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 화면(디자인·렌더링). 평소 건드릴 일 없음 |
| `products.js` | 상품 데이터. **여기만 수정** |
| `.nojekyll` | GitHub Pages 에서 Jekyll 처리를 끄는 파일 |
