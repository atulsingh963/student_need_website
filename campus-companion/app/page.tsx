import Navbar from "@/components/Navbar";
import Link from "next/link";
import { BookOpen, Calendar, Users, ShoppingBag } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <div className="px-4 py-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-primary-container px-4 py-20 sm:px-6 sm:py-32 lg:px-8 overflow-hidden relative">
          {/* Abstract circles for decoration */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-white/20 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-80 w-80 rounded-full bg-secondary/10 blur-3xl"></div>

          <div className="relative text-center z-10">
            <h1 className="text-4xl font-normal tracking-tight text-on-primary-container sm:text-5xl md:text-6xl font-[Google Sans]">
              <span className="block">Your Ultimate</span>{" "}
              <span className="block font-bold text-primary">
                Campus Companion
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-xl text-gray-700 sm:max-w-3xl">
              Everything you need for your student life in one place. Events, notes, marketplace - beautifully organized.
            </p>
            <div className="mx-auto mt-10 max-w-sm sm:flex sm:justify-center gap-4">
              <Link
                href="/login"
                className="flex w-full items-center justify-center rounded-full border border-transparent bg-primary px-8 py-3 text-base font-medium text-white hover:bg-blue-700 md:py-4 md:px-10 md:text-lg shadow-sm hover:shadow-md transition-all"
              >
                Get Started
              </Link>
              <Link
                href="/#features"
                className="mt-3 sm:mt-0 flex w-full items-center justify-center rounded-full border border-outline bg-transparent px-8 py-3 text-base font-medium text-primary hover:bg-primary-container/50 md:py-4 md:px-10 md:text-lg transition-all"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard
            icon={<Calendar className="h-8 w-8 text-blue-500" />}
            title="Events & Calendar"
            description="Never miss a fest, club meet, or exam schedule."
          />
          <FeatureCard
            icon={<BookOpen className="h-8 w-8 text-green-500" />}
            title="Notes & Study"
            description="Share and access study materials and notes."
          />
          <FeatureCard
            icon={<Users className="h-8 w-8 text-purple-500" />}
            title="Community"
            description="Connect with clubs and student societies."
          />
          <FeatureCard
            icon={<ShoppingBag className="h-8 w-8 text-orange-500" />}
            title="Marketplace"
            description="Buy, sell, and exchange books and equipment."
          />
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex flex-col items-center rounded-2xl bg-white p-6 shadow-sm border border-gray-100 transition-all hover:shadow-md text-center hover:scale-105">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-medium text-gray-900">{title}</h3>
      <p className="text-sm text-gray-500">{description}</p>
    </div>
  );
}
