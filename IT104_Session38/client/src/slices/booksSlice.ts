import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { Book } from "../types/types";

interface BooksState {
  list: Book[];
  loading: boolean;
  error: string | null;
}

const initialState: BooksState = {
  list: [],
  loading: false,
  error: null,
};

// Fetch danh sách sách
export const fetchBooks = createAsyncThunk("books/fetchBooks", async () => {
  const res = await axios.get("http://localhost:8080/books");
  return res.data;
});

// Thêm sách mới
export const addBook = createAsyncThunk("books/addBook", async (book: Omit<Book, "id">) => {
  const res = await axios.post("http://localhost:8080/books", book);
  return res.data;
});

// Cập nhật sách
export const updateBook = createAsyncThunk("books/updateBook", async (book: Book) => {
  const res = await axios.put(`http://localhost:8080/books/${book.id}`, book);
  return res.data;
});

// Xóa sách
export const deleteBook = createAsyncThunk("books/deleteBook", async (id: number) => {
  await axios.delete(`http://localhost:8080/books/${id}`);
  return id;
});

const booksSlice = createSlice({
  name: "books",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchBooks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.list = action.payload;
        state.loading = false;
      })
      .addCase(fetchBooks.rejected, (state) => {
        state.loading = false;
        state.error = "Lỗi khi tải danh sách sách";
      })

      // Add
      .addCase(addBook.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addBook.fulfilled, (state, action) => {
        state.list.push(action.payload);
        state.loading = false;
      })
      .addCase(addBook.rejected, (state) => {
        state.loading = false;
        state.error = "Lỗi khi thêm sách";
      })

      // Update
      .addCase(updateBook.fulfilled, (state, action) => {
        const index = state.list.findIndex((b) => b.id === action.payload.id);
        if (index !== -1) state.list[index] = action.payload;
      })

      // Delete
      .addCase(deleteBook.fulfilled, (state, action) => {
        state.list = state.list.filter((b) => b.id !== action.payload);
      });
  },
});

export default booksSlice.reducer;
