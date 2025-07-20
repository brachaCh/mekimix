import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../app/store";
import { setSearch } from "../store/slices/mentorsFiltersSlice";

export default function MentorSearch() {
  const dispatch = useDispatch();
  const search = useSelector((state: RootState) => state.mentorsFilters.search);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearch(e.target.value));
  };

  return (
    <input
      type="text"
      placeholder="חפש מנטור או משפחה..."
      value={search}
      onChange={handleChange}
      className="border p-2 rounded w-full mb-4"
    />
  );
}

