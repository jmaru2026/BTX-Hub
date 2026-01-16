import * as React from 'react';
import styles from './BtxPortal.module.scss';
import type { IBtxPortalProps } from './IBtxPortalProps';
import { Icon } from '@fluentui/react';
import { fetchLatestNews, fetchQuickLinkList } from '../services/SpService';
import { NewsItem, QuickLink } from '../services/ISpService';

interface MissionCriticalLink {
  icon: string;
  label: string;
  url?: string;
}

interface MissionCriticalSection {
  sectionTitle?: string;
  links: MissionCriticalLink[];
}

interface Alert {
  title: string;
  description: string;
}
const BtxHub: React.FC<IBtxPortalProps> = ({ pageTitle, pageSubTitle, pageBannerImageUrl, quicklinkList, context }) => {


  const [newsItems, setNewsItems] = React.useState<NewsItem[]>([]);
  const [newsLoading, setNewsLoading] = React.useState<boolean>(true);
  const [newsError, setNewsError] = React.useState<string | null>(null);

  const [resources, setResources] = React.useState<QuickLink[]>([]);
  const [qlLoading, setQlLoading] = React.useState<boolean>(true);
  const [qlError, setQlError] = React.useState<string | null>(null);



  // LEFT SIDE: HELP AND INFORMATIONAL RESOURCES

  // const resources: Resource[] = [
  //   {
  //     title: "Report an IT Issue",
  //     icon: "Headset",
  //     bg: "#FCE7EF",
  //     iconColor: "#D94687"
  //   },
  //   {
  //     title: "Corporate Directory",
  //     icon: "People",
  //     bg: "#DBEAFE",
  //     iconColor: "#2563EB"
  //   },
  //   {
  //     title: "Employee Docs Tab",
  //     icon: "TextDocument",
  //     bg: "#E0F2FE",
  //     iconColor: "#0284C7"
  //   },
  //   {
  //     title: "Station 411",
  //     icon: "Phone",
  //     bg: "#FCE7EF",
  //     iconColor: "#D94687"
  //   },
  //   {
  //     title: "BTXShip Release Notes",
  //     icon: "DocumentSet",
  //     bg: "#FEE2E2",
  //     iconColor: "#DC2626"
  //   },
  //   {
  //     title: "MyBTX Release Notes",
  //     icon: "Camera",
  //     bg: "#E0F2FE",
  //     iconColor: "#0284C7"
  //   }
  // ];

  // RIGHT SIDE: MISSION CRITICAL SYSTEMS
  const missionCritical: MissionCriticalSection[] = [
    {
      sectionTitle: "Core Logistics Operations",
      links: [
        // { label: "BTXShip", icon: "DeliveryTruck" },
        // { label: "Corporate Programs", icon: "Shop" }
      ]
    },
    {
      sectionTitle: "",
      links: [
        // { label: "HubSpot - CRM", icon: "CRMReport" },
        // { label: "LMS365 - Training", icon: "ReadingMode" },
        // { label: "MyBTX", icon: "Contact" },
        // { label: "PowerBI Dashboards", icon: "BarChart4" },
        // { label: "Sales Commission Program", icon: "Money" }
      ]
    }
  ];

  // RIGHT SIDE: OPERATIONAL ALERTS
  const alerts: Alert[] = [
    // {
    //   title: "Mandatory Password Reset",
    //   description:
    //     "All users must reset WMS credentials by end of day. Link in email."
    // },
    // {
    //   title: "Q3 Ethics Training Overdue",
    //   description:
    //     "Review your status in LMS365. Deadline for completion is 48 hours."
    // },
    // {
    //   title: "TMS Scheduled Outage",
    //   description:
    //     "TMS will be down from 1:00 AM - 4:00 AM EST, Nov 27th."
    // }
  ];

  // Home Page Banner Image 
  const defaultBannerImage =
    'https://images.unsplash.com/photo-1541976844346-f18aeac57b06?q=80&w=1600&auto=format&fit=crop';

  const bannerImageUrl =
    pageBannerImageUrl && pageBannerImageUrl.trim() !== ''
      ? pageBannerImageUrl
      : defaultBannerImage;

  // Call News List data 
  const loadNews = async () => {
    try {
      setNewsLoading(true);

      const items = await fetchLatestNews();
      setNewsItems(items);

      console.log("news Item =>", items)

    } catch (err: any) {
      console.error(err);
      setNewsError(err.message || "Failed to load news");
    } finally {
      setNewsLoading(false);
    }
  };

  React.useEffect(() => {
    loadNews();
  }, []);


  // Call getQuick Link List

  const resolveImageUrl = (image: string): string => {
    if (!image) return "";

    // If already absolute, return as-is
    if (image.startsWith("http")) return image;

    // Convert server-relative to absolute safely
    return new URL(image, context.pageContext.web.absoluteUrl).toString();
  };

  const getQuickLinkList = async () => {
    try {
      setQlLoading(true);
      setQlError(null);

      const result = await fetchQuickLinkList(quicklinkList, context);
      setResources(result || []);
    } catch (err) {
      console.error("Failed to load quick links", err);
      setQlError("Failed to load quick links");
    } finally {
      setQlLoading(false);
    }
  };


  React.useEffect(() => {
    getQuickLinkList();
  }, [quicklinkList]);

  return (
    <div className={styles.btxHubPage}>
      {/* MAIN GRID */}
      <div className={styles.mainGrid}>

        {/* LEFT COLUMN */}
        <div className={styles.leftCol}>

          {/* HERO BANNER */}
          {/* <div className={styles.heroBanner}> */}
          <div
            className={styles.heroBanner}
            style={{ backgroundImage: `url(${bannerImageUrl})` }}
          >
            <div className={styles.heroOverlay}>
              <div className={styles.heroText}>
                {/* <div className={styles.heroTitle}>Welcome to the BTX HUB</div>  */}
                <div className={styles.heroTitle}>{pageTitle}</div>
                <div className={styles.heroSubtitle}>
                  {pageSubTitle}
                  {/* BTX Global Logistics: Fast, flexible shipping worldwide by air, land, and sea. */}
                </div>
              </div>
            </div>
          </div>

          {/* BTX NEWS */}
          <div className={styles.card} style={{ paddingBottom: '6px' }}>
            <div className={styles.cardHeader}>
              <div className={styles.cardHeaderLeft}>
                <span className={styles.cardHeaderIcon}>
                  <Icon iconName="News" style={{ fontSize: "2em" }} />
                </span>
                <span className={styles.cardHeaderTitle}>BTX News</span>
              </div>

            </div>
            {newsLoading ? (
              <div className={styles.loadingContainer}>
                <p>Loading news...</p>
              </div>
            ) : newsError ? (
              <div className={styles.errorContainer}>
                <p style={{ color: 'red' }}> {newsError}</p>
              </div>
            ) : newsItems.length === 0 ? (
              <div className={styles.emptyState}>
                <p>No news articles found.</p>
                <p style={{ fontSize: '14px', color: '#666' }}>
                  Make sure you have published news posts on this site.
                </p>
              </div>
            ) : (
              <div className={styles.newsGrid}>
                {newsItems.map((item, idx) => (
                  <div className={styles.newsCard} key={idx}>
                    <div
                      className={styles.newsImage}
                      style={{ backgroundImage: `url(${item.image})` }}
                    />
                    <div className={styles.newsBorder}></div>
                    <div className={styles.newsBody}>
                      <div className={styles.newsTitle}>{item.title}</div>
                      <div className={styles.newsMeta}>
                        {item.category} | {item.date}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button className={styles.linkBtn}>
              <span>  View All Operational Bulletins </span>
              <Icon iconName="DecreaseIndentArrowMirrored" className={styles.newsShowMore} style={{ fontSize: "2em" }} />
            </button>
          </div>

          {/* HELP AND INFORMATIONAL RESOURCES */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardHeaderLeft}>
                <span className={styles.cardHeaderIcon}>
                  <Icon iconName="FabricNetworkFolder" style={{ fontSize: "2em", color: "#008ee1" }} />
                </span>
                <span className={styles.cardHeaderTitle}>
                  Help and Informational Resources
                </span>
              </div>
            </div>

            {/* <div className={styles.resourcesGrid}>
              {resources.map((r, idx) => {
                const imageUrl = r.image
                  ? resolveImageUrl(r.image)
                  : "";

                const redirectUrl = r.redirectUrl ? r.redirectUrl : "";

                return (
                  <a
                    key={idx}
                    href={redirectUrl || undefined}
                    target={redirectUrl ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className={styles.resourceTile}
                    onClick={(e) => {
                      if (!redirectUrl) {
                        e.preventDefault();
                      }
                    }}
                  >
                    <div
                      className={styles.resourceIconCircle}
                      style={{
                        backgroundColor: r.bg || "#F0F0F0",
                        backgroundImage: `url(${imageUrl})`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "center",
                        backgroundSize: "24px 24px"
                      }}
                    />
                    <div className={styles.resourceTitle}>
                      {r.title ? r.title : "Untitled"}
                    </div>
                  </a>
                );
              })}
            </div> */}

            <>

              {/* Loading */}
              {qlLoading && (
                <div className={styles.quickLinkMessage}>
                  Loading quick links...
                </div>
              )}

              {/* Error */}
              {!qlLoading && qlError && (
                <div className={styles.quickLinkError}>
                  {qlError}
                </div>
              )}

              {/* Empty */}
              {!qlLoading && !qlError && resources.length === 0 && (
                <div className={styles.quickLinkMessage}>
                  Quick links not available
                </div>
              )}

              {!qlLoading && !qlError && resources.length > 0 && (
                <div className={styles.resourcesGrid}>
                  {resources.map((r, idx) => {
                    const imageUrl = r.image ? resolveImageUrl(r.image) : "";
                    const redirectUrl = r.redirectUrl || "";

                    return (
                      <a
                        key={idx}
                        href={redirectUrl || "#"}
                        target={redirectUrl ? "_blank" : "#"}
                        rel="noopener noreferrer"
                        className={styles.resourceTile}
                        onClick={(e) => {
                          if (!redirectUrl) e.preventDefault();
                        }}
                      >
                        <div
                          className={styles.resourceIconCircle}
                          style={{
                            backgroundColor: r.bg || "#F0F0F0",
                            backgroundImage: imageUrl ? `url(${imageUrl})` : "",
                            backgroundRepeat: "no-repeat",
                            backgroundPosition: "center",
                            backgroundSize: "24px 24px"
                          }}
                        />
                        <div className={styles.resourceTitle}>
                          {r.title || "Untitled"}
                        </div>
                      </a>
                    );
                  })}
                </div>
              )}
            </>

          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className={styles.rightCol}>

          {/* MISSION CRITICAL SYSTEMS */}
          <div className={styles.sideCard}>
            <div className={styles.sideCardHeader}>
              <Icon iconName="Settings" className={styles.sideCardHeaderSettingsIcon} />
              <span className={styles.sideCardHeaderTitle}>
                Mission Critical Systems
              </span>
            </div>

            <div className={styles.sideCardBody}>
              {missionCritical.map((sec, sIdx) => (
                <div key={sIdx} className={styles.sideSection}>
                  {sec.sectionTitle ? (
                    <div className={styles.sideSectionTitle}>
                      {sec.sectionTitle}
                    </div>
                  ) : null}

                  <div className={styles.sideLinks}>
                    {sec.links.map((l, lIdx) => (
                      <button key={lIdx} className={styles.sideLinkRow}>
                        <span className={styles.sideLinkIcon}>
                          <Icon iconName={l.icon} />
                        </span>
                        <span className={styles.sideLinkText}>{l.label}</span>
                        <span className={styles.sideLinkArrow}>
                          <Icon iconName="ChevronRight" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* OPERATIONAL ALERTS */}
          <div className={styles.sideCard}>
            <div className={styles.sideCardHeader}>
              <Icon iconName="Ringer" className={styles.sideCardHeaderRingerIcon} />
              <span className={styles.sideCardHeaderTitle}>
                Operational Alerts
              </span>
            </div>

            <div className={styles.alertsBody}>
              {alerts?.length > 0 ? (
                alerts.map((a, idx) => (
                  <div key={idx} className={styles.alertItem}>
                    <div className={styles.alertTitle}>{a.title}</div>
                    <div className={styles.alertDesc}>{a.description}</div>
                  </div>
                ))
              ) : (
                <div className={styles.emptyState}>
                  <p>No alerts at this time</p>
                </div>
              )}

              <button className={styles.viewAllBtn}>
                <span>  View All </span>
                <Icon iconName="DecreaseIndentArrowMirrored" className={styles.newsShowMore} style={{ fontSize: "2em" }} />
              </button>

            </div>
          </div>

        </div>
      </div>

      {/* FOOTER */}
      <div className={styles.footer}>
        © 2025 BTX HUB, All Rights Reserved.
      </div>
    </div>
  );
};

export default BtxHub;