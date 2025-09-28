import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BookCard } from "./BookCard";
import { AddBookModal } from "./AddBookModal";
import { fetchBooks } from "../slices/booksSlice";
import type { RootState, AppDispatch } from "../stores/store";
import { Spin } from "antd";

export const BookManager: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const books = useSelector((state: RootState) => state.books.list);
  const loading = useSelector((state: RootState) => state.books.loading);

  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  const filteredBooks = books.filter((b) =>
    b.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Spin
      spinning={loading}
      size="large"
      className="fixed inset-0 flex items-center justify-center bg-white z-50"
    >
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold mb-2">📚 Book Library Manager</h1>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded"
            onClick={() => setShowModal(true)}
          >
            ADD BOOK
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <input
            type="text"
            placeholder="Search by title"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border rounded px-3 py-2 flex-grow min-w-[200px]"
          />
          <button
            className="ml-auto border border-blue-600 text-blue-600 px-5 py-2 rounded-lg"
            onClick={() => setSearchTerm("")}
          >
            CLEAR
          </button>
        </div>

        {filteredBooks.length === 0 ? (
          <p className="text-center text-gray-500">Không có sách nào</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredBooks.map((b) => (
              <BookCard key={b.id} book={b} />
            ))}
          </div>
        )}

        {showModal && <AddBookModal onClose={() => setShowModal(false)} />}
      </div>
    </Spin>
  );
};
