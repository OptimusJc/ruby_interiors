import { useState, useCallback } from "react";

interface ContactPaperState {
  count: number;
  itemCode: string;
  showModal: boolean;
  selectedSubcategory: string | null;
  selectedProductId: number | null;
  selectedImageId: number | null;
}

const useContactPaperState = () => {
  const [count, setCount] = useState<number>(1);
  const [itemCode, setItemCode] = useState<string>("");
  const [showModal, setShowModal] = useState<boolean>(false);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(
    null,
  );
  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    null,
  );
  const [selectedImageId, setSelectedImageId] = useState<number | null>(null);

  // Reset all state
  const resetAllState = useCallback(() => {
    setCount(1);
    setItemCode("");
    setShowModal(false);
    setSelectedSubcategory(null);
    setSelectedProductId(null);
    setSelectedImageId(null);
  }, []);

  // Reset only product-related state (when changing subcategory)
  const resetProductState = useCallback(() => {
    setCount(1);
    setItemCode("");
    setShowModal(false);
    setSelectedProductId(null);
    setSelectedImageId(null);
  }, []);

  return {
    // State values
    count,
    itemCode,
    showModal,
    selectedSubcategory,
    selectedProductId,
    selectedImageId,

    // State setters
    setCount,
    setItemCode,
    setShowModal,
    setSelectedSubcategory,
    setSelectedProductId,
    setSelectedImageId,

    // Reset functions
    resetAllState,
    resetProductState,
  };
};

export default useContactPaperState;
