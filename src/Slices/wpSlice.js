import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// =============================
// Async Thunks (API Calls)
// =============================

// Fetch watches list
export const fetchWatch = createAsyncThunk("wp/fetchWatch", async () => {
  const res = await axios.get("http://localhost:3000/watchlist");
  return res.data;
});

// Fetch perfumes list
export const fetchPerfs = createAsyncThunk("wp/fetchPerfs", async () => {
  const res = await axios.get("http://localhost:3000/Perfumelist");
  return res.data;
});

// =============================
// Local Storage Orders
// =============================
const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];

// =============================
// Slice Definition
// =============================
const wpSlice = createSlice({
  name: "wp",
  initialState: {
    watch: [],
    perfs: [],
    orders: savedOrders,
    isLoading: false,
    error: null,
    currentUser: null,
  },

  reducers: {
    // Add new order
    addOrder: (state, action) => {
      state.orders.push(action.payload);
      localStorage.setItem("orders", JSON.stringify(state.orders));
    },

    // Remove order by index
    removeOrder: (state, action) => {
      state.orders.splice(action.payload, 1);
      localStorage.setItem("orders", JSON.stringify(state.orders));
    },

    // Update order status
    updateOrderStatus: (state, action) => {
      const { index, newStatus } = action.payload;
      if (state.orders[index]) {
        state.orders[index].status = newStatus;
        localStorage.setItem("orders", JSON.stringify(state.orders));
      }
    },

    // Set current user
    setCurrentUser: (state, action) => {
      state.currentUser = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      // Watches
      .addCase(fetchWatch.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchWatch.fulfilled, (state, action) => {
        state.watch = action.payload;
        state.isLoading = false;
      })
      .addCase(fetchWatch.rejected, (state, action) => {
        state.error = action.error.message;
        state.isLoading = false;
      })

      // Perfumes
      .addCase(fetchPerfs.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchPerfs.fulfilled, (state, action) => {
        state.perfs = action.payload;
        state.isLoading = false;
      })
      .addCase(fetchPerfs.rejected, (state, action) => {
        state.error = action.error.message;
        state.isLoading = false;
      });
  },
});

// =============================
// Export Actions & Reducer
// =============================
export const { addOrder, removeOrder, updateOrderStatus, setCurrentUser } =
  wpSlice.actions;

export default wpSlice.reducer;
