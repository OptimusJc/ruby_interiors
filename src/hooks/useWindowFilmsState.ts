import { useState, useCallback } from "react";

// Custom hook for better state management
const useWindowFilmsState = () => {
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>("");
  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    null,
  );
  const [count, setCount] = useState<number>(1);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [itemCode, setItemCode] = useState<string>("");

  const resetProductState = useCallback(() => {
    setSelectedProductId(null);
    setCount(1);
  }, []);

  const resetAllState = useCallback(() => {
    setSelectedSubcategory("");
    setSelectedProductId(null);
    setCount(1);
  }, []);

  return {
    selectedSubcategory,
    setSelectedSubcategory,
    selectedProductId,
    setSelectedProductId,
    count,
    setCount,
    showModal,
    setShowModal,
    itemCode,
    setItemCode,
    resetProductState,
    resetAllState,
  };
};

export default useWindowFilmsState;
