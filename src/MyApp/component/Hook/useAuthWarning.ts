export const useAuthWarning = () => {
  const showWarning = (e: React.MouseEvent) => {
    e.stopPropagation();
    alert("⚠️ Please authorize to use the service.");
  };
  return { showWarning };
};
