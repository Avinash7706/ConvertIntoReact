// TermsOfService.jsx
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function TermsOfService() {
  return (
    <>
    
    
        <Header />
   <div className="max-w-4xl mx-auto px-4 mt-20 py-10 text-black">
        <h1 className="text-4xl font-bold mb-6">Terms of Service</h1>
        <p className="mb-6 text-black">
          Welcome to our platform. These Terms of Service (“Terms”) govern your access to and use of our services, products, and website (“Services”). By using our Services, you agree to these Terms in full. If you do not agree with any part of the Terms, you must not use our Services.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-3">1. Use License</h2>
        <p className="mb-4 text-black">
          Permission is granted to temporarily download one copy of the materials (information or software) on the website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title. Under this license, you may not:
        </p>
        <ul className="list-disc list-inside text-black space-y-2 ml-4">
          <li>Modify or copy the materials</li>
          <li>Use the materials for any commercial purpose</li>
          <li>Attempt to decompile or reverse engineer any software</li>
          <li>Remove any copyright or proprietary notations</li>
          <li>Transfer materials to another person or "mirror" on another server</li>
        </ul>
        <p className="mt-4 text-black">
          This license shall automatically terminate if you violate any of these restrictions and may be terminated at any time. Upon termination, you must destroy any downloaded materials in your possession.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-3">2. User Responsibilities</h2>
        <p className="mb-4 text-black">
          Users are expected to use the platform responsibly. You must not engage in any activity that disrupts or interferes with our Services, servers, or networks. You must comply with all applicable laws, regulations, and community guidelines.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-3">3. Account and Security</h2>
        <p className="mb-4 text-black">
          You are responsible for maintaining the confidentiality of your account credentials. You agree to notify us immediately of any unauthorized use of your account. We are not liable for any loss or damage arising from your failure to protect your login information.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-3">4. Disclaimer</h2>
        <p className="mb-4 text-black">
          The materials on our platform are provided "as is". We make no warranties, expressed or implied, and hereby disclaim all warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-3">5. Limitation of Liability</h2>
        <p className="mb-4 text-black">
          In no event shall we or our suppliers be liable for any damages arising out of the use or inability to use the materials on our platform, even if we have been notified orally or in writing of the possibility of such damage.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-3">6. Modifications to Terms</h2>
        <p className="mb-4 text-black">
          We may revise these Terms at any time without notice. By using this platform, you agree to be bound by the then-current version of these Terms of Service.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-3">7. Governing Law</h2>
        <p className="text-black">
          These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which our company is established, without regard to its conflict of law provisions.
        </p>
      </div>
   <div className=" bottom-0 left-0 right-0"> 
       <Footer/>
     </div>
    </>
  
  );
}
