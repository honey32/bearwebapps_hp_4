## レベル2の見出し_1はめちゃくちゃ長大でうまく改行できるか確認する {#heading-1}

素早い茶色の狐がのろまな犬を飛び越す
素早い茶色の狐がのろまな犬を飛び越す
素早い茶色の狐がのろまな犬を飛び越す
素早い茶色の狐がのろまな犬を飛び越す
素早い茶色の狐がのろまな犬を飛び越す  
スペース二個で改行される

:::note
Note 記法
:::

> ブロック引用

空行が入ると段落が分けられる

## レベル2の見出し_2 {#heading-2}

本文コンテンツ `inline code` はどうなるか `inline に日本語が含まれるとどうなるか` を
テスト。スタイルが崩れないことを確認するために長めの文章になっている。  
テストテスト

_強調斜体_ **強調太字**

### レベル3の見出し {#heading-2-1}

- 番号なしリスト
- 番号なしリスト

1. 番号付きリスト
1. 番号付きリスト
1. 番号付きリスト

```diff-tsx {13}
  // src/a/aa.tsx
  const a: ReactNode = (
    <div
-     id="xabcd"
      className={styles.aaa}
-     onClick={() => console.log("aaa")}
    >
-     abcd
+     A Button
    </div>
  )

  const b = null + undefined + 10

  const backtickStr = `aaa${a + b + 10}ccc`
```

コードサンプルその2

```tsx
// src/s.tsx
const s = "aaa";
```

### レベル3の見出し、その2 {#heading-2-2}

ああああ

## ああああ {#heading-3}

ああああいいうう
