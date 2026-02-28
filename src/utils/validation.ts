interface FormData {
  id: string;
  src: string;
  name: string;
  desc: string;
  rating: string;
  category: string;
  link: string;
}

export const validateForm = (formData: FormData): Record<string, string> => {
  const errors: Record<string, string> = {};

  if (!formData.id.trim()) {
    errors.id = "Movie ID is required";
  } else if (isNaN(Number(formData.id))) {
    errors.id = "Movie ID must be a number";
  }

  if (!formData.src.trim()) {
    errors.src = "Image URL is required";
  } else if (!formData.src.startsWith("http")) {
    errors.src = "Please enter a valid URL";
  }

  if (!formData.name.trim()) {
    errors.name = "Movie name is required";
  }

  if (!formData.rating.trim()) {
    errors.rating = "Rating is required";
  } else {
    const ratingNum = parseFloat(formData.rating);
    if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      errors.rating = "Rating must be between 1 and 5";
    }
  }

  if (!formData.category.trim()) {
    errors.category = "Category is required";
  }

  if (!formData.link.trim()) {
    errors.link = "Video URL is required";
  } else if (!formData.link.startsWith("http")) {
    errors.link = "Please enter a valid URL";
  }

  return errors;
};

export const isFormValid = (formData: FormData): boolean => {
  return (
    formData.id.trim().length > 0 &&
    formData.src.trim().length > 0 &&
    formData.name.trim().length > 0 &&
    formData.rating.trim().length > 0 &&
    formData.category.trim().length > 0 &&
    formData.link.trim().length > 0
  );
};
