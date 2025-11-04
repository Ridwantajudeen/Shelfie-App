import { createContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { useUser } from "../hooks/useUser";

export const BooksContext = createContext();

export function BooksProvider({ children }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useUser();

  // Fetch all books belonging to current user
  async function fetchBooks() {
    if (!user?.id) return setBooks([]);

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("books")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setBooks(data || []);
    } catch (error) {
      console.error("Fetch books error:", error.message);
    } finally {
      setLoading(false);
    }
  }

  // Fetch single book by ID
  async function fetchBookById(id) {
    try {
      const { data, error } = await supabase
        .from("books")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error(" Fetch book error:", error.message);
      return null;
    }
  }

  // Create a new book
  async function createBook(data) {
    if (!user?.id) return;

    try {
      const { error } = await supabase.from("books").insert([
        {
          ...data,
          user_id: user.id,
        },
      ]);

      if (error) throw error;
      await fetchBooks();
    } catch (error) {
      console.error(" Create book error:", error.message);
    }
  }

  // Delete a book
  async function deleteBook(id) {
    try {
      const { error } = await supabase.from("books").delete().eq("id", id);
      if (error) throw error;
      setBooks((prev) => prev.filter((book) => book.id !== id));
    } catch (error) {
      console.error(" Delete book error:", error.message);
    }
  }

  // Auto-fetch when user logs in/out
  useEffect(() => {
    if (user) fetchBooks();
    else setBooks([]);
  }, [user]);

  // Optional: Real-time updates
  useEffect(() => {
    if (!user) return;

    const channel = supabase
      .channel("books-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "books" },
        (payload) => {
          if (payload.eventType === "INSERT") {
            setBooks((prev) => [payload.new, ...prev]);
          }
          if (payload.eventType === "DELETE") {
            setBooks((prev) => prev.filter((book) => book.id !== payload.id));
          }
          if (payload.eventType === "UPDATE") {
            
            setBooks((prev) =>
              prev.map((b) => (b.id === payload.new.id ? payload.new : b))
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  return (
    <BooksContext.Provider
      value={{
        books,
        loading,
        fetchBooks,
        fetchBookById,
        createBook,
        deleteBook,
      }}
    >
      {children}
    </BooksContext.Provider>
  );
}
