'use client'
// pages/index.tsx
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link'; // Import Link for navigation
import { useState, Fragment } from 'react';
import { SignInButton, SignUpButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

// Define the feature data type
interface Feature {
  title: string;
  img: string;
  desc: string;
}

// const features: Feature[] = [
//   {
//     title: "Colorize Image",
//     img: "/1. colorize image.webp",
//     desc: "Turn black-and-white photos into vibrant, full-color memories in one click.",
//   },
//   {
//     title: "Restore & Colorize",
//     img: "/2. Restore and colorize image and remove any scratches or imperfection.webp",
//     desc: "Repair cracks, scratches and fading while adding natural color.",
//   },
//   {
//     title: "Change Weather",
//     img: "/3. Change the weather from summer to winter.png",
//     desc: "Transform sunny summer scenes into magical winter wonderlands instantly.",
//   },
//   {
//     title: "Object Remove & Replace",
//     img: "/4. Object remove and creative replace.png",
//     desc: "Erase unwanted items and fill the space with AI-generated content.",
//   },
//   {
//     title: "Transfer Style",
//     img: "/5. Transfer style.webp",
//     desc: "Apply the look of famous paintings or any reference image to your photo.",
//   },
//   {
//     title: "Change Hair Style",
//     img: "/6. change hair style.webp",
//     desc: "Try new cuts, colors and lengths without visiting the salon.",
//   },
//   {
//     title: "Change Outfits & Accessories",
//     img: "/7. Change outfits and accessories.webp",
//     desc: "Swap clothing, add jewelry or glasses to match any vibe.",
//   },
//   {
//     title: "Change Facial Expression",
//     img: "/8. change facial expression.png",
//     desc: "Make your subject smile, wink, or show any emotion you need.",
//   },
//   {
//     title: "Change Text in Image",
//     img: "/9. change text in image.webp",
//     desc: "Edit or translate any text inside your photos seamlessly.",
//   },
//   {
//     title: "Remove All Text",
//     img: "/10. Remove all text in image.png",
//     desc: "Clean memes, posters or screenshots by erasing every word.",
//   },
//   {
//     title: "Mockup T-Shirts",
//     img: "/11. Mockup t-shirts.png",
//     desc: "Generate realistic apparel mock-ups from any artwork or logo.",
//   },
//   {
//     title: "Sketch to Illustration",
//     img: "/12. from sketch image to completed illustration.png",
//     desc: "Upload a doodle and watch it become a detailed illustration.",
//   },
//   {
//     title: "Change Location",
//     img: "/13. change location of character.png",
//     desc: "Teleport your subject to Times Square, the beach or anywhere else.",
//   },
//   {
//     title: "remove watermark",
//     img: "/14. removewatermark.webp",
//     desc: "remove watermark from image",
//   },
//   {
//     title: "Generate Poster",
//     img: "/15. generate a poster from image.png",
//     desc: "Turn any picture into a print-ready movie, event or ad poster.",
//   },
//   {
//     title: "Multi-Image Reference",
//     img: "/16. Multi image reference.webp",
//     desc: "Blend multiple photos to guide the AI for ultra-accurate results.",
//   },
// ];

const testimonials = [
  {
    text: "Using editphotofast for my photo editing was a fantastic decision. The quality was outstanding, and it saved me so much time!",
    name: "John Doe",
    handle: "@johndoe",
  },
  {
    text: "The photo edits I received transformed my social media presence and gave my photos a professional touch. Truly a game changer!",
    name: "Jack Smith",
    handle: "@jacksmith",
  },
  {
    text: "I was completely blown away by the results. This AI editing service exceeded all my expectations. Absolutely amazing!",
    name: "Jill Smith",
    handle: "@jillsmith",
  },
];

const faqs = [
  {
    question: "How does editphotofast work?",
    answer: "editphotofast uses advanced AI models to analyze and edit your photos. You simply upload an image, select the desired feature (e.g., colorize, restore, or change style), and our AI processes it to give you the final, professionally edited result. The process is quick and intuitive, giving you professional-quality edits in a matter of seconds."
  },
  {
    question: "Is my data safe with editphotofast?",
    answer: "Yes, we prioritize your data security. All uploaded photos are encrypted and processed on secure servers. We do not store your images longer than necessary to complete your request, and we never share your data with third parties."
  },
  {
    question: "How many photos can I edit for best results?",
    answer: "For most features, a single high-quality photo is enough. However, for features like 'Multi-Image Reference,' providing several images can help the AI achieve more precise and accurate results, blending elements from each."
  },
  {
    question: "Can I use editphotofast for commercial purposes?",
    answer: "Yes, our paid plans allow for commercial use. The specific terms and usage rights vary by plan, so please review our pricing section for more details on commercial licensing."
  },
  {
    question: "How often do you update the AI model?",
    answer: "We are constantly working to improve our AI. We release updates to the models and new features regularly to ensure we are providing the best and most current technology to our users."
  },
  {
    question: "What are the differences between the free and paid plans?",
    answer: "The free plan offers a limited number of credits and basic features, perfect for trying out the app. Our paid plans unlock more advanced features, higher usage limits, priority support, and commercial usage rights. You can find a detailed breakdown in our pricing section."
  },
];

// New credit-based pricing data
const creditPacks = [
  {
    credits: 5,
    price: "$0.99",
  },
  {
    credits: 10,
    price: "$1.99",
  },
  {
    credits: 25,
    price: "$3.99",
  },
  {
    credits: 50,
    price: "$6.99",
  },
  {
    credits: 100,
    price: "$9.99",
  },
];

const LandingPage = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <Fragment>
      <Head>
        <title>editphotofast - AI Photo Editor</title>
        <meta name="description" content="Editphotofast is an AI photo editor that transforms your photos with the power of artificial intelligence." />
      </Head>

      <main className="font-sans">
        {/* Navigation Bar */}
        <header className="fixed top-0 w-full z-50 bg-white shadow-md">
          <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
            <div className="text-2xl font-bold text-gray-900">editphotofast</div>
            <ul className="hidden md:flex space-x-6">
              <li><a href="#features" className="text-gray-600 hover:text-gray-900">Features</a></li>
              <li><a href="#pricing" className="text-gray-600 hover:text-gray-900">Pricing</a></li>
              <li><a href="#testimonials" className="text-gray-600 hover:text-gray-900">Testimonials</a></li>
              <li><a href="#faq" className="text-gray-600 hover:text-gray-900">FAQ</a></li>
            </ul>
            <div className="flex items-center space-x-4">
              <SignedOut>
                <SignInButton>
                  <button className="text-gray-600 hover:text-gray-900">Sign In</button>
                </SignInButton>
                <SignUpButton>
                  <button className="bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 transition">Sign Up</button>
                </SignUpButton>
              </SignedOut>
            </div>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center justify-center text-center bg-gray-100 pt-[72px]">
          <div className="absolute inset-0 bg-white opacity-50"></div>
          <div className="relative z-10 p-6">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4 leading-tight">
              AI Photo Editing, Simplified
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              From restoring old memories to applying new creative styles, our AI technology ensures you get professional-quality edits effortlessly.
            </p>
            <SignedOut>
              <SignUpButton>
                <button className="bg-purple-600 text-white text-lg font-bold px-8 py-4 rounded-full shadow-lg hover:bg-purple-700 transition-transform transform hover:scale-105">
                  ✨ Start Editing Now ✨
                </button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <Link href="/dashboard">
                <button className="bg-purple-600 text-white text-lg font-bold px-8 py-4 rounded-full shadow-lg hover:bg-purple-700 transition-transform transform hover:scale-105">
                  ✨ Start Editing Now ✨
                </button>
              </Link>
            </SignedIn>
          </div>
        </section>

        {/* Features Section */}
        {/* <section id="features" className="py-20 bg-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Unlock Unlimited Editing Possibilities</h2>
            <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
              Our platform offers a wide range of features designed to enhance your photos. From easy-to-use editing tools to powerful AI-powered enhancements, we have everything you need to bring your photos to life.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="flex flex-col items-center p-6 bg-gray-100 rounded-lg shadow-md transition-transform transform hover:scale-105">
                  <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <Image
                      src={feature.img}
                      alt={feature.title}
                      layout="fill"
                      objectFit="cover"
                      className="rounded-lg"
                    />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-center">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section> */}

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 bg-gray-100">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Users Say</h2>
            <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
              Discover why thousands of users are choosing editphotofast for effortless, high-quality photo editing, from professional headshots to vibrant social media content.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition">
                  <p className="text-gray-700 italic mb-4">"{testimonial.text}"</p>
                  <div className="flex items-center justify-center">
                    <div className="ml-4">
                      <p className="font-semibold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.handle}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section (Updated to credit-based) */}
        <section id="pricing" className="py-20 bg-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Pricing</h2>
            <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
              Purchase credits to unlock all of our powerful AI photo editing tools. 1 credit = 1 edit.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 justify-center">
              {creditPacks.map((pack, index) => (
                <div key={index} className="bg-gray-100 p-8 rounded-lg shadow-lg border border-gray-200">
                  <h3 className="text-4xl font-bold text-gray-900 mb-2">{pack.credits}</h3>
                  <p className="text-xl font-medium text-gray-600 mb-4">Credits</p>
                  <button className="w-full py-3 rounded-md font-bold text-lg bg-purple-600 text-white hover:bg-purple-700 transition">
                    Select
                  </button>
                  <p className="mt-4 text-xl font-bold text-gray-900">{pack.price}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section id="faq" className="py-20 bg-gray-100">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
              Here are some of the most frequently asked questions about our AI photo editor.
            </p>
            <div className="max-w-3xl mx-auto space-y-4 text-left">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md cursor-pointer transition" onClick={() => toggleFaq(index)}>
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-semibold text-gray-900">{faq.question}</h3>
                    <svg className={`w-6 h-6 transform transition-transform ${activeFaq === index ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </div>
                  {activeFaq === index && (
                    <p className="mt-4 text-gray-600">{faq.answer}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer CTA */}
        <section className="py-20 bg-gray-200 text-center">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Ready to Edit Your Photos?</h2>
            <p className="text-lg text-gray-600 mb-8">Join thousands of users who are already creating amazing, edited photos with AI.</p>
            <SignedOut>
              <SignUpButton>
                <button className="bg-purple-600 text-white text-lg font-bold px-8 py-4 rounded-full shadow-lg hover:bg-purple-700 transition-transform transform hover:scale-105">
                  ✨ Start Editing Now ✨
                </button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <Link href="/dashboard">
                <button className="bg-purple-600 text-white text-lg font-bold px-8 py-4 rounded-full shadow-lg hover:bg-purple-700 transition-transform transform hover:scale-105">
                  ✨ Start Editing Now ✨
                </button>
              </Link>
            </SignedIn>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-800 text-white py-8">
          <div className="container mx-auto px-6 text-center">
            <p>&copy; 2025 editphotofast. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </Fragment>
  );
};

export default LandingPage;