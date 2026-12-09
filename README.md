# openapi-types-sample

FastAPI と Next.js をつなぐ仕組みを学ぶためのサンプルです。

## このサンプルで分かること

1. FastAPI は、コードの型定義から API 仕様書 `openapi.json` を自動で出力する（`backend/main.py`）
2. `openapi-typescript` が、`openapi.json` から TypeScript の型を生成する（`frontend/src/types/api.d.ts`）
3. `openapi-fetch` がその型を使い、型付きで API を呼び出す（`frontend/src/lib/client.ts`、`frontend/src/app/page.tsx`）

バックエンドの項目名や型を変えて型を生成し直すと、フロントエンドの合わなくなった箇所が型エラーになります。

## 起動手順

Python 3.10 以上と uv、Node.js 20.9 以上が必要です。

### 1. バックエンド

```sh
cd backend
uv sync
uv run uvicorn main:app --port 8000
```

### 2. 型の生成

バックエンドを起動したまま、別のターミナルで実行します。

```sh
cd frontend
npm install
npm run gen:types
```

リポジトリの `src/types/api.d.ts` は生成前の仮ファイルです。生成するまで、型を使っている箇所は型エラーになります。

### 3. フロントエンド

```sh
npm run dev
```

http://localhost:3000 を開きます。

## 型生成ライブラリの選定理由

- `openapi-typescript` は生成物が型定義だけなので、何が生成されているかが見えやすい
- `openapi-fetch` は、通常の `fetch` に近い形で型付きの呼び出しができる

`orval` のようにクライアント関数まで生成する方式もあります。生成物が大きく仕組みが見えにくいため、今回は採用しませんでした。
