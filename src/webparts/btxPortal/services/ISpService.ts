export interface NewsItem {
  title: string;
  category: string;
  date: string;
  image: string;
  description?: string;
}

// Interface for Quick Link
export interface QuickLink {
  title: string;
  image: string;
  bg: string;
  redirectUrl: string;
}
