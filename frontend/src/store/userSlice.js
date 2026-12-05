import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_BASE_URL } from "../config";

export const fetchAllUsers = createAsyncThunk(
  "users/fetchAllUsers",
  async (_, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    if (!token) return rejectWithValue("Not authenticated");
    try {
      const { data } = await axios.get(`${API_BASE_URL}/api/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return data;
    } catch {
      return rejectWithValue("Failed to fetch users");
    }
  }
);

export const searchUsers = createAsyncThunk(
  "users/searchUsers",
  async (query, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    if (!token) return rejectWithValue("Not authenticated");
    try {
      const { data } = await axios.get(
        `${API_BASE_URL}/api/users?q=${encodeURIComponent(query)}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return data; // array of users
    } catch {
      return rejectWithValue("Failed to search users");
    }
  }
);

const userSlice = createSlice({
  name: "users",
  initialState: {
    allUsers: [],
    loadingAllUsers: false,
    searchResults: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearUserSearch(state) {
      state.searchResults = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllUsers.pending, (state) => {
        state.loadingAllUsers = true;
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.loadingAllUsers = false;
        state.allUsers = action.payload;
      })
      .addCase(fetchAllUsers.rejected, (state) => {
        state.loadingAllUsers = false;
      })
      .addCase(searchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.searchResults = action.payload;
      })
      .addCase(searchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearUserSearch } = userSlice.actions;
export default userSlice.reducer;
