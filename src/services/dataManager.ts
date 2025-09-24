import { fetchBookingData } from "./index";

const CACHE_KEY = "bookingData";
const EXPIRY_KEY = "bookingExpiry";

export const getBookingData = async () => {
  const cache = localStorage.getItem(CACHE_KEY);
  const expiry = localStorage.getItem(EXPIRY_KEY);

  // 1. 判断缓存是否有效
  if (cache && expiry && Date.now() < Number(expiry)) {
    return JSON.parse(cache);
  }

  // 2. 否则请求新数据
  try {
    const data = await fetchBookingData();

    // 取 expiryTime 做缓存有效期
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    localStorage.setItem(EXPIRY_KEY, data.expiryTime * 1000 + "");

    return data;
  } catch (err) {
    // 错误处理：如果有旧缓存，降级用旧缓存
    if (cache) {
      console.warn("Using cached  error.");
      return JSON.parse(cache);
    }
    throw err;
  }
};
