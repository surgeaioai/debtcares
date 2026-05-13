import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Blog() {
  const posts = [
    {
      title: "Understanding Debt Consolidation vs. Debt Settlement",
      excerpt: "Learn the key differences between these two common debt relief strategies and find out which one is right for your financial situation.",
      date: "May 12, 2026",
      readTime: "5 min read",
      category: "Education",
    },
    {
      title: "How to Negotiate With Creditors Successfully",
      excerpt: "A step-by-step guide to communicating with creditors, reducing interest rates, and setting up manageable payment plans.",
      date: "April 28, 2026",
      readTime: "7 min read",
      category: "Tips",
    },
    {
      title: "The Psychological Toll of Debt and How to Overcome It",
      excerpt: "Debt is not just a financial issue; it's an emotional one. Here are practical ways to manage stress while tackling your debt.",
      date: "April 15, 2026",
      readTime: "6 min read",
      category: "Mental Health",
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

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <div key={i} className="group relative flex flex-col items-start justify-between rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink/5 transition-all hover:shadow-md hover:ring-primary/20">
                <div className="flex items-center gap-x-4 text-xs">
                  <time dateTime={post.date} className="text-ink-dim">
                    {post.date}
                  </time>
                  <span className="relative z-10 rounded-full bg-primary/10 px-3 py-1.5 font-medium text-primary">
                    {post.category}
                  </span>
                </div>
                <div className="group relative">
                  <h3 className="mt-3 text-lg font-semibold leading-6 text-ink group-hover:text-primary transition-colors">
                    <a href="#">
                      <span className="absolute inset-0" />
                      {post.title}
                    </a>
                  </h3>
                  <p className="mt-5 line-clamp-3 text-sm leading-6 text-ink-dim">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-8 flex items-center gap-x-4">
                  <div className="text-sm leading-6">
                    <p className="font-semibold text-ink">
                      <span className="text-ink-dim font-normal">{post.readTime}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
