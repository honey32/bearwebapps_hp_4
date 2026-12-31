## コード

インラインの `code` と、日本語を含む `インラインコード` です。

```tsx
export const greet = (name: string) => {
  return `Hello, ${name}`;
};
```

行ハイライトと行番号:

```tsx {2,4-5}
const a = 1;
const highlighted = true;
const c = 3;
const from = 4;
const to = 5;
```

diff 表示:

```diff-tsx
  const value = (
    <div
-     className="old"
+     className="new"
    />
  );
```
