import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import type { Book } from "../types/types";
import { useDispatch } from "react-redux";
import { deleteBook } from "../slices/booksSlice";
import type { AppDispatch } from "../stores/store";
import { useState } from "react";
import { EditBookModal } from "./EditBookModal";

interface Props {
  book: Book;
}

export const BookCard: React.FC<Props> = ({ book }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [showEdit, setShowEdit] = useState(false);

  const handleDelete = () => {
    const confirmed = window.confirm("Bạn có chắc chắn muốn xóa sách ko ?");
    if (!confirmed) return;
    dispatch(deleteBook(book.id));
  };

  return (
    <>
      <div className="border rounded-lg shadow p-4 flex justify-between items-center">
        <div>
          <h2 className="font-semibold text-lg">{book.title}</h2>
          <p className="text-sm text-gray-600">
            Tác giả: {book.author} • Năm: {book.year} • Thể loại: {book.category}
          </p>
        </div>
        <div className="flex gap-3">
          <button
            className="flex items-center gap-1 text-gray-600"
            onClick={() => setShowEdit(true)}
          >
            <EditOutlined />
          </button>
          <button
            className="flex items-center gap-1 text-gray-600"
            onClick={handleDelete}
          >
            <DeleteOutlined />
          </button>
        </div>
      </div>

      {showEdit && (
        <EditBookModal book={book} onClose={() => setShowEdit(false)} />
      )}
    </>
  );
};
