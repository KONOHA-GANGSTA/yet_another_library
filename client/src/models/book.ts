type BookHolder = {
  id: number;
  full_name: string;
};

export type Book = {
  id: number;
  title: string;
  publication_year: string;
  author_full_name: string;
  current_holder: BookHolder | null;
};
