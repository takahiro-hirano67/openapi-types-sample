# openapi-types-sample

FastAPI と Next.js をつなぐ仕組みを学ぶためのサンプルです。

## このサンプルで分かること

1. FastAPI は、コードの型定義から API 仕様書 `openapi.json` を自動で出力する（`backend/main.py`）
2. `openapi-typescript` が、`openapi.json` から TypeScript の型を生成する（`frontend/src/types/api.d.ts`）
3. `openapi-fetch` がその型を使い、型付きで API を呼び出す（`frontend/src/lib/client.ts`、`frontend/src/app/page.tsx`）

バックエンドの項目名や型を変えて型を生成し直すと、フロントエンドの合わなくなった箇所が型エラーになります。

## 起動手順

Python 3.10 以上と uv、Node.js 20.9 以上が必要です。

### 1. リポジトリの取得

```sh
git clone https://github.com/takahiro-hirano67/openapi-types-sample.git
cd openapi-types-sample
```

### 2. バックエンド

```sh
cd backend
uv sync
uv run uvicorn main:app --port 8000
```

### 3. 型の生成

バックエンドを起動したまま、別のターミナルで実行します。

```sh
cd frontend
npm install
npm run gen:types
```

リポジトリの `src/types/api.d.ts` は生成済みの型定義で、バックエンドの API を変更した場合は、バックエンドの起動中に `npm run gen:types` で再生成します。

### 4. フロントエンド

```sh
npm run dev
```

http://localhost:3000 を開きます。

## なぜ openapi-typescript / openapi-fetch を使うのか

素の `fetch` と手書きの型でも、同じことは実装できます。ただし、バックエンドのモデルを変更しても手書きの型は自動では追従せず、ずれに気づけません。URL やパスのタイプミスも、コンパイルでは検出できません。

- `openapi-typescript` は、FastAPI が出力する `openapi.json` から型定義を自動生成します。バックエンドの変更後に型を再生成すれば、合わなくなった箇所が TypeScript のエラーになるため、ずれを機械的に検出できます。
- `openapi-fetch` は、生成された型を使う `fetch` の薄いラッパーです。呼び出し方は通常の `fetch` に近いまま、パス、パラメータ、レスポンスに型が付きます。

生成されるのは型定義だけなので、通信の仕組みが見えやすいことも、この組み合わせの利点です。

`orval` のようにクライアント関数まで生成する方式もありますが、生成物が大きく仕組みが見えにくいため、今回は採用しませんでした。
