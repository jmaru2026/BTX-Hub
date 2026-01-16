import { WebPartContext } from "@microsoft/sp-webpart-base";

export interface IBtxPortalProps {
  isDarkTheme: boolean;
  environmentMessage: string;
  hasTeamsContext: boolean;
  userDisplayName: string;
  pageTitle: string;
  pageSubTitle: string;
  pageBannerImageUrl: string;
  quicklinkList: any;
  context: WebPartContext;
}
