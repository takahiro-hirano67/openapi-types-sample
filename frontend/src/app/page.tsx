"use client";

import { useEffect, useState } from "react";
import { client } from "@/lib/client";
// components は自動生成される型（npm run gen:types を実行するまでは型エラーになる）
import type { components } from "@/types/api";

// バックエンドの Book モデルと Genre Enum に対応する型
type Book = components["schemas"]["Book"];
type Genre = components["schemas"]["Genre"];

// select の選択肢。Genre にない値を書くと型エラーになる
const GENRES: Genre[] = ["novel", "tech", "business", "comics"];

export default function Page() {
  const [genre, setGenre] = useState<Genre | "">(""); // "" は「すべて」
  const [books, setBooks] = useState<Book[]>([]);
  const [selected, setSelected] = useState<Book | null>(null);

  // 起動時と、ジャンルが変わるたびに一覧を取得する
  useEffect(() => {
    async function fetchBooks() {
      // GET /books?genre=...（undefined のパラメータは URL に付かない）
      const { data } = await client.GET("/books", {
        params: { query: { genre: genre || undefined } },
      });
      if (data) setBooks(data);
    }
    fetchBooks();
  }, [genre]);

  // クリックされた書籍の詳細を取得する
  async function fetchBook(id: number) {
    // GET /books/{book_id}（{book_id} の部分は params.path で渡す）
    const { data } = await client.GET("/books/{book_id}", {
      params: { path: { book_id: id } },
    });
    if (data) setSelected(data);
  }

  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="mb-4 text-2xl font-bold">書籍一覧</h1>

      <select
        className="mb-4 rounded border p-1"
        value={genre}
        onChange={(e) => setGenre(e.target.value as Genre | "")}
      >
        <option value="">すべて</option>
        {GENRES.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>

      <ul className="divide-y">
        {books.map((book) => (
          <li key={book.id}>
            <button
              className="w-full cursor-pointer py-2 text-left hover:underline"
              onClick={() => fetchBook(book.id)}
            >
              {book.title} / {book.author.name} / {book.price}円
            </button>
          </li>
        ))}
      </ul>

      {selected && (
        <section className="mt-6 rounded border p-4">
          <h2 className="text-lg font-bold">{selected.title}</h2>
          <p>著者：{selected.author.name}</p>
          <p>ジャンル：{selected.genre}</p>
          <p>出版年：{selected.published_year}年</p>
          <p>価格：{selected.price}円</p>
          {/* description は任意項目なので、ない場合もある */}
          <p>説明：{selected.description ?? "なし"}</p>
        </section>
      )}
    </main>
  );
}
