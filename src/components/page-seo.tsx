import { Helmet } from "react-helmet-async";
import { portfolioData } from "../data/content";

interface PageSeoProps {
  title: string;
  description: string;
}

export const PageSeo = ({ title, description }: PageSeoProps) => {
  const fullTitle = portfolioData.seo.titleTemplate.replace("%s", title);

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta content={description} name="description" />
      <meta content={portfolioData.site.name} property="og:site_name" />
      <meta content={fullTitle} property="og:title" />
      <meta content={description} property="og:description" />
    </Helmet>
  );
};
