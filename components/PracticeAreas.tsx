
"use client";
import Link from "next/link";
import { FaBalanceScale, FaGavel, FaFileInvoiceDollar, FaBuilding } from "react-icons/fa";

export default function PracticeAreas() {
  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-white">
      <div className="container mx-auto px-4">

        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 sm:mb-16 text-black">
          Practice Areas
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">

          {/* Civil Law */}
          <div className="p-8 bg-gray-100 rounded-xl flex flex-col items-start gap-4 hover:shadow-lg transition">
            <FaBalanceScale className="text-blue-800 text-4xl" />
            <h4 className="text-xl font-bold text-black">Civil Law</h4>
            <p className="text-gray-600">
              Property disputes, contracts, and civil litigation.
            </p>
            <Link href="/Practice_Areas">
            <p className="text-blue-700 font-semibold cursor-pointer hover:underline">
              Learn More →
            </p>
          </Link>
          </div>

          {/* Criminal Law */}
          <div className="p-8 bg-gray-100 rounded-xl flex flex-col items-start gap-4 hover:shadow-lg transition">
            <FaGavel className="text-blue-800 text-4xl" />
            <h4 className="text-xl font-bold text-black">Criminal Defense</h4>
            <p className="text-gray-600">
              Strong defense for criminal cases.
            </p>
            <Link href="/Practice_Areas">
            <p className="text-blue-700 font-semibold cursor-pointer hover:underline">
              Learn More →
            </p>
            </Link>
          </div>

          {/* Income Tax */}
          <div className="p-8 bg-gray-100 rounded-xl flex flex-col items-start gap-4 hover:shadow-lg transition">
            <FaFileInvoiceDollar className="text-blue-800 text-4xl" />
            <h4 className="text-xl font-bold text-black">Income Tax</h4>
            <p className="text-gray-600">
              Tax planning, compliance, and dispute resolution.
            </p>
            <Link href="/Practice_Areas">
            <p className="text-blue-700 font-semibold cursor-pointer hover:underline">
              Learn More →
            </p>
            </Link>
          </div>

          {/* Company Matters */}
          <div className="p-8 bg-gray-100 rounded-xl flex flex-col items-start gap-4 hover:shadow-lg transition">
            <FaBuilding className="text-blue-800 text-4xl" />
            <h4 className="text-xl font-bold text-black">Company Matters</h4>
            <p className="text-gray-600">
              Corporate registration, compliance, and advisory.
            </p>
            <Link href="/Practice_Areas">
            <p className="text-blue-700 font-semibold cursor-pointer hover:underline">
              Learn More →
            </p>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}