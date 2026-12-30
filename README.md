# HSK 6 mỗi ngày

App học 1.777 từ mới của HSK 6 (đề cương HSK 3.0), giao diện tiếng Việt: thẻ từ với lịch ôn FSRS, trắc nghiệm, đục lỗ và viết tay. Không có máy chủ: tiến độ chỉ lưu trên trình duyệt của người học.

- `index.html`: app. Mốc kế hoạch nằm ở `GOAL` và `NEW_UNTIL`.
- `words.json`: `w` từ, `p` pinyin, `h` Hán Việt, `m` nghĩa, `s` câu, `e` nghĩa câu, `l` ngôn ngữ của nghĩa câu, `k` ba cách viết sai.
- `strokes/`: dữ liệu nét chữ.

Nghĩa tiếng Việt và âm Hán Việt do AI viết, có thể có lỗi.

## Nguồn và giấy phép

- Danh sách từ: [complete-hsk-vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary) và [hsk30](https://github.com/harukicoder/hsk30) (MIT)
- Câu ví dụ: [hsk-sentences-audio](https://github.com/no7z/hsk-sentences-audio) (CC BY-SA 4.0). Pinyin: CC-CEDICT (CC BY-SA 4.0). `words.json` dùng giấy phép CC BY-SA 4.0.
- [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) (MIT), [Hanzi Writer](https://hanziwriter.org) (MIT)
- Nét chữ: [Make Me a Hanzi](https://github.com/skishore/makemeahanzi), Arphic Public License (`ARPHICPL.txt`)
