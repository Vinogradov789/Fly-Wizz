export const calculateHeight = (length: number, itemHeight: number, max: number, min = 0) => {
  const dropdownHeight = itemHeight * length;

  if (dropdownHeight < min) return min.toString();

  if (dropdownHeight > max) return max.toString();

  return dropdownHeight.toString();
};
