import BlogContent from "@/components/BlogContent";
import BlogHeader from "@/components/BlogHeader";
import Breadcrumb from "@/components/Breadcrumb";

export default function Blog() {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Insights", href: "/insights" },
    { label: "Pressure Points..." },
  ];

  const blogData = {
    title:
      "PRESSURE POINTS: HOW THE RUSSIA-UKRAINE CONFLICT IS RESHAPING GLOBAL BUSINESS RESILIENCE",
    publishedDate: "2 weeks ago",
    readTime: "2 mins. read",
    featuredImage: "/images/blog1.svg",
  };

  const contentParagraphs = [
    "Dr Claire Keogh is a highly accomplished international business consultant with 20 years of proven results-focused experience in social research, business development, and consultancy with a Doctorate in Philosophy focused on creating leading edge positive work-life balance norms within IT and other diverse business sectors. Claire combines multi-level Information Technology expertise with in-depth knowledge of the social and organisational dynamics critical to creating and maintaining business success. Claire is a noted University Lecturer, published international author and highly sought after keynote speaker who designs and elevates business practices globally",
    "Dr Claire Keogh is a highly accomplished international business consultant with 20 years of proven results-focused experience in social research, business development, and consultancy with a Doctorate in Philosophy focused on creating leading edge positive work-life balance norms within IT and other diverse business sectors. Claire combines multi-level Information Technology expertise with in-depth knowledge of the social and organisational dynamics critical to creating and maintaining business success.",
  ];

  return (
    <div className="min-h-screen bg-white">
      <Breadcrumb items={breadcrumbItems} />

      <BlogHeader
        title={blogData.title}
        publishedDate={blogData.publishedDate}
        readTime={blogData.readTime}
        featuredImage={blogData.featuredImage}
      />

      <BlogContent
        content={contentParagraphs}
        inlineImage="/images/blog1.svg"
      />
    </div>
  );
}
