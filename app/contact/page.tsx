import NewContactView from "@/components/NewContactView";

export const metadata = {
    title: "Contact Us - Nisschay",
    description:
        "Have an idea, a business challenge or a software requirement? Contact Nisschay to discuss custom software development, web applications, AI integration and business automation solutions.",
};

export default function ContactPage() {
    return (
        <main className="relative min-h-screen pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 overflow-x-clip bg-white">
            <NewContactView />
        </main>
    );
}
