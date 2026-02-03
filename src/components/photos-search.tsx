import React from "react";
import SearchIcon from "../assets/icons/search.svg?react";
import InputText from "./input-text";
import { debounce } from "../helpers/utils";


export default function PhotosSearch() {
  const [inputValue, setInputValue] = React.useState("");

  const debounceSetValue = React.useCallback(
    debounce((value: string) => {
      // Simulate search action
      console.log("Searching for:", value)
    }, 500),
    []
  );

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setInputValue(value);
    debounceSetValue(value);
  }

  return (
    <InputText 
      icon={SearchIcon}
       placeholder="Buscar fotos..." 
       className="flex-1"
       value={inputValue}
       onChange={handleInputChange}
       />
  );
}