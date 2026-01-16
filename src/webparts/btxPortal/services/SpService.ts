import { WebPartContext } from "@microsoft/sp-webpart-base";
import { spfi, SPFI, SPFx } from "@pnp/sp";
import "@pnp/sp/webs";
import "@pnp/sp/lists";
import "@pnp/sp/items";
import { NewsItem, QuickLink } from "./ISpService";

var _sp: SPFI | null = null;

export const getSP = (context?: WebPartContext): SPFI => {
  if (context != null) {
    _sp = spfi().using(SPFx(context));
  }
  return _sp!;
};

// call spfx list 


// Function to fetch latest 4 news from SharePoint using PnP SP
export const fetchLatestNews = async (): Promise<NewsItem[]> => {
  try {
    const sp = getSP();

    // Fetch news items using PnP SP
    const items = await sp.web.lists
      .getByTitle("Site Pages")
      .items
      .select(
        "Title",
        "Description",
        "BannerImageUrl",
        "FirstPublishedDate",
        "PromotedState",
        "Created"
      )
      .filter("PromotedState eq 2") // 2 means it's a news post
      .orderBy("FirstPublishedDate", false) // false = descending
      .top(4)();

    // Transform SharePoint data to your NewsItem format
    const newsItems: NewsItem[] = items.map((item: any) => ({
      title: item.Title || 'Untitled',
      category: 'Company News', // You can customize this based on your taxonomy/category field
      date: new Date(item.FirstPublishedDate || item.Created).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric'
      }),
      image: item.BannerImageUrl?.Url || 'https://via.placeholder.com/800x400',
      description: item.Description
    }));

    return newsItems;
  } catch (error) {
    console.error('Error in fetchLatestNews:', error);
    return [];
  }
};


// Function to fetch quick links from SharePoint list using PnP SP
// export const fetchQuickLinkList = async (listId: string, context: WebPartContext): Promise<QuickLink[]> => {

//   const sp = getSP(context);

//   // Fetch list items with attachments
//   const items = await sp.web.lists
//     .getById(listId)
//     .items
//     .select(
//       "Id",
//       "Title",
//       "ResourceIcon",
//       "BackgroundColor",
//       "RedirectURL",
//       "AttachmentFiles"
//     )
//     .expand("AttachmentFiles")
//     .top(5000)();

//   return items.map((item: any) => {
//     let imageUrl = "";

//     if (item.ResourceIcon && item.AttachmentFiles?.length) {
//       try {
//         // ResourceIcon is JSON text containing fileName
//         const iconObj = JSON.parse(item.ResourceIcon);

//         // Find matching attachment
//         const attachment = item.AttachmentFiles.find(
//           (file: any) => file.FileName === iconObj.fileName
//         );

//         imageUrl = attachment?.ServerRelativeUrl || "";

//       } catch (error) {
//         console.warn("Invalid ResourceIcon JSON for item:", item.Id, error);
//       }
//     }

//     return {
//       title: item.Title || "Untitled",
//       image: imageUrl, // Safe & dynamic
//       bg: item.BackgroundColor || "#F0F0F0",
//       redirectUrl: item.RedirectURL?.Url || "#",
//     };
//   });
// };

export const fetchQuickLinkList = async (
  listId: string,
  context: WebPartContext
): Promise<QuickLink[]> => {

  const sp = getSP(context);

  const items = await sp.web.lists
    .getById(listId)
    .items
    .select(
      "Id",
      "Title",
      "ResourceIconURL",
      "BackgroundColor",
      "RedirectURL"
    )
    .top(5000)();

  return items.map((item: any) => ({
    title: item.Title || "Untitled",

    // Image URL directly from text column
    image: item.ResourceIconURL || "",

    bg: item.BackgroundColor || "#F0F0F0",

    redirectUrl: item.RedirectURL?.Url || "#",
  }));
};