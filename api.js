import axios from 'axios';

// Backend adresi .env dosyasındaki EXPO_PUBLIC_API_URL'den okunur (bkz. .env.example).
const BASE_URL = (process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8080').replace(/\/+$/, '');
const API_URL = `${BASE_URL}/api`;

// Backend kapak resimlerini "/images/..." şeklinde göreli yol olarak döndürür.
const withCoverUrl = (book) => ({
  ...book,
  coverImage: book.coverImage?.startsWith('/images/')
    ? `${BASE_URL}${book.coverImage}`
    : book.coverImage,
});

// Kitapları getiren fonksiyon
export const fetchBooks = async () => {
  try {
    const response = await axios.get(`${API_URL}/books`);
    // Liste boşsa backend 204 ve boş gövde döndürür
    return (response.data || []).map(withCoverUrl);
  } catch (error) {
    console.error("Kitapları alırken hata:", error.message);
    throw error;
  }
};

// Kitap detaylarını getiren fonksiyon
export const fetchBookDetails = async (bookId) => {
  try {
    const response = await axios.get(`${API_URL}/books/${bookId}`);
    return withCoverUrl(response.data);
  } catch (error) {
    console.error("Kitap detaylarını alırken hata:", error.message);
    throw error;
  }
};

// Kitap ekleyen fonksiyon
export const addBook = async (book) => {
  try {
    const response = await axios.post(`${API_URL}/books`, book);
    return response.data;
  } catch (error) {
    console.error("Kitap eklerken hata:", error.message);
    throw error;
  }
};

// Kitabın müsaitlik durumunu güncelleyen fonksiyon
export const updateBookAvailability = (bookId, available) =>
  axios.patch(`${API_URL}/books/${bookId}/availability`, { available });

// Kitap silen fonksiyon
export const deleteBookById = (bookId) =>
  axios.delete(`${API_URL}/books/${bookId}`);
