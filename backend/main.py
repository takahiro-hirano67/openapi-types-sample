from enum import Enum

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# フロントエンド（別のポート）からブラウザ経由で呼べるように CORS を許可する
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["GET"],
)


# ここで定義した Enum やモデルは /openapi.json に出力され、
# フロントエンドの TypeScript の型の元になる
class Genre(str, Enum):
    novel = "novel"
    tech = "tech"
    business = "business"
    comics = "comics"


class Author(BaseModel):
    name: str


class Book(BaseModel):
    id: int
    title: str
    author: Author
    genre: Genre
    published_year: int
    price: int
    description: str | None = None  # 任意項目


# データベースの代わりのダミーデータ
BOOKS = [
    Book(id=1, title="海辺の図書室", author=Author(name="青木 遥"), genre=Genre.novel,
         published_year=2019, price=1600, description="港町の小さな図書室を舞台にした物語。"),
    Book(id=2, title="雨の日の手紙", author=Author(name="石川 透"), genre=Genre.novel,
         published_year=2022, price=1400),
    Book(id=3, title="はじめての Web API", author=Author(name="上田 誠"), genre=Genre.tech,
         published_year=2023, price=2800, description="HTTP と API の基本を学ぶ入門書。"),
    Book(id=4, title="型で考えるプログラミング", author=Author(name="遠藤 美咲"), genre=Genre.tech,
         published_year=2024, price=3200),
    Book(id=5, title="小さなチームの仕事術", author=Author(name="大野 健"), genre=Genre.business,
         published_year=2021, price=1800, description="少人数で成果を出すための工夫を紹介する。"),
    Book(id=6, title="ねこ店長の一日", author=Author(name="加藤 まり"), genre=Genre.comics,
         published_year=2020, price=700),
]


# 戻り値の型注釈（list[Book] や Book）が、レスポンスの型として openapi.json に載る
@app.get("/books")
def list_books(genre: Genre | None = None) -> list[Book]:
    """書籍の一覧を返す。genre を指定すると絞り込む。"""
    if genre is None:
        return BOOKS
    return [book for book in BOOKS if book.genre == genre]


@app.get("/books/{book_id}")
def get_book(book_id: int) -> Book:
    """1冊の詳細を返す。"""
    for book in BOOKS:
        if book.id == book_id:
            return book
    raise HTTPException(status_code=404, detail="Book not found")
