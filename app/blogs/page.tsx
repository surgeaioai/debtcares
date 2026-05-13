import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BlogCard from "../components/BlogCard";

export default function Blogs() {
  const posts = [
    {
      slug: "how-to-settle-credit-card-debt",
      title: "How to Settle Credit Card Debt: A Step-by-Step Guide",
      excerpt: "Learn the proven strategies to negotiate with creditors, reduce your principal balances, and eliminate credit card debt for good without bankruptcy.",
      date: "May 12, 2026",
      readTime: "6 min read",
      category: "Education",
      image: "/blog 1-a .png",
    },
    {
      slug: "debt-relief-options",
      title: "Comparing the Best Debt Relief Options in 2026",
      excerpt: "From debt consolidation loans to settlement programs and credit counseling. Discover the pros and cons of each major debt relief strategy.",
      date: "May 08, 2026",
      readTime: "8 min read",
      category: "Guides",
      image: "/blog 2-a.png",
    },
    {
      slug: "unsecured-debts",
      title: "What Are Unsecured Debts and How to Manage Them",
      excerpt: "Medical bills, credit cards, and personal loans are unsecured debts. Find out what this means for your financial liability and how to clear them.",
      date: "April 25, 2026",
      readTime: "5 min read",
      category: "Finance",
      image: "/blog 3-a.png",
    },
    {
      slug: "debt-management",
      title: "The Ultimate Guide to Effective Debt Management",
      excerpt: "Take control of your finances by building a sustainable debt management plan. Discover budgeting secrets that accelerate your path to a debt-free life.",
      date: "April 18, 2026",
      readTime: "7 min read",
      category: "Planning",
      image: "/blog 4-a.png",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-ink selection:bg-primary/20">
      <Navbar />
      
      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
              DebtCares <span className="text-primary">Blog</span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-ink-dim">
              Insights, guides, and strategies to help you navigate your journey to financial freedom.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {posts.map((post) => (
              <BlogCard key={post.slug} {...post} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
