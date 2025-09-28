import { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addBook } from "../slices/booksSlice";
import type { RootState, AppDispatch } from "../stores/store";

interface Props {
  onClose: () => void;
}

export const AddBookModal: React.FC<Props> = ({ onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const books = useSelector((state: RootState) => state.books.list);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState<number | "">("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");
  const titleRef = useRef<HTMLInputElement>(null);

  const handleAdd = async () => {
    if (!title.trim()){ 
        return setError("Tên sách không được để trống");
    }
    if (books.some((b) => b.title.toLowerCase() === title.toLowerCase())){
      return setError("Tên sách không được trùng");
    }
    if (!author.trim()){
         return setError("Tên tác giả không được để trống");
    }
    if (year === "" || year <= 0){ 
        return setError("Năm xuất bản không hợp lệ");
    }
    if (!category.trim()){
         return setError("Tên thể loại không được để trống");
    }

    // Gọi API
    await dispatch(addBook({title,author,year: Number(year),category: Number(category),}));

    // Reset form
    setTitle("");
    setAuthor("");
    setYear("");
    setCategory("");
    setError("");
    titleRef.current?.focus();
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-white rounded-lg p-6 w-[500px] shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-center">📚 Add Book</h2>

        <div className="grid grid-cols-1 gap-4">
          <input
            ref={titleRef}
            type="text"
            placeholder="Title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`border rounded px-3 py-2 w-full ${
              error.includes("Tên sách") ? "border-red-500" : ""
            }`}
          />
          <input
            type="text"
            placeholder="Author *"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className={`border rounded px-3 py-2 w-full ${
              error.includes("tác giả") ? "border-red-500" : ""
            }`}
          />
          <input
            type="number"
            placeholder="Year *"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className={`border rounded px-3 py-2 w-full ${
              error.includes("Năm") ? "border-red-500" : ""
            }`}
          />
          <input
            type="number"
            placeholder="Category *"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`border rounded px-3 py-2 w-full ${
              error.includes("thể loại") ? "border-red-500" : ""
            }`}
          />
        </div>

        {error && <p className="text-red-600 mt-2 text-sm">{error}</p>}

        <div className="flex justify-end gap-3 mt-6">
          <button
            className="text-gray-600 hover:text-gray-900"
            onClick={onClose}
          >
            CANCEL
          </button>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
            onClick={handleAdd}
          >
            ADD
          </button>
        </div>
      </div>
    </div>
  );
};
