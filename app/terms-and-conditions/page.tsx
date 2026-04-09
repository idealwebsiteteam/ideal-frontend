"use client"
import { ChevronDown, ChevronUp, Coffee } from "lucide-react"
import { useState } from "react"

export default function TermsOfService() {
  const [expandedSections, setExpandedSections] = useState<Record<number, boolean>>({
    0: true, // Start with introduction expanded
  })

  const toggleSection = (sectionId: number) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }))
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 bg-white pt-[120px]">
      <div className="mb-8 border-b pb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms of Service</h1>
        <div className="text-gray-700">
          <p className="mb-4">
            Welcome to Ideal Coffee Machines (https://idealcoffeemachines.com/). Throughout the site, the terms "we,"
            "us," and "our" refer to Ideal Coffee Machines. We offer this website, including all information, tools, and
            services available from this site, to you, the user, conditioned upon your acceptance of all terms,
            conditions, policies, and notices stated here.
          </p>

          <p className="mb-4">
            By visiting our site and/or purchasing from us, you engage in our "Service" and agree to be bound by the
            following Terms of Service ("Terms"), including additional terms, conditions, and policies referenced herein
            and/or available by hyperlink. These Terms apply to all users of the site, including but not limited to
            browsers, vendors, customers, merchants, and content contributors.
          </p>

          <p className="mb-4">
            Please read these Terms of Service carefully before accessing or using our website. By accessing or using
            any part of the site, you agree to be bound by these Terms. If you do not agree with all the terms and
            conditions of this agreement, then you may not access the website or use any services. If these Terms are
            considered an offer, acceptance is expressly limited to these Terms of Service.
          </p>

          <p>
            Any new features or tools added to our website shall also be subject to these Terms. We reserve the right to
            update, change, or replace any part of these Terms by posting updates on our website. It is your
            responsibility to check this page periodically for changes. Your continued use of the website following any
            changes constitutes acceptance of those changes.
          </p>
        </div>
      </div>

      {/* Section 1 - ONLINE STORE TERMS */}
      <div className="mb-6 border-b pb-4">
        <button onClick={() => toggleSection(1)} className="flex justify-between items-center w-full text-left">
          <h2 className="text-xl font-semibold text-gray-800">1 - ONLINE STORE TERMS</h2>
          {expandedSections[1] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>

        {expandedSections[1] && (
          <div className="mt-3 text-gray-700 space-y-3">
            <p>
              By agreeing to these Terms of Service, you confirm that you are at least the legal age of majority in your
              country of residence or that you have given consent for your minor dependents to use this site.
            </p>
            <p>
              You may not use our products for any illegal or unauthorized purpose, nor may you, in the use of the
              Service, violate any laws in your jurisdiction (including but not limited to copyright laws).
            </p>
            <p>You must not transmit any malware, viruses, or any other destructive code.</p>
            <p>A violation of any of these Terms may result in immediate termination of your Services.</p>
          </div>
        )}
      </div>

      {/* Section 2 - GENERAL CONDITIONS */}
      <div className="mb-6 border-b pb-4">
        <button onClick={() => toggleSection(2)} className="flex justify-between items-center w-full text-left">
          <h2 className="text-xl font-semibold text-gray-800">2 - GENERAL CONDITIONS</h2>
          {expandedSections[2] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>

        {expandedSections[2] && (
          <div className="mt-3 text-gray-700 space-y-3">
            <p>We reserve the right to refuse service to anyone for any reason at any time.</p>
            <p>
              You understand that your content (excluding credit card information) may be transferred unencrypted and
              involve:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Transmissions over various networks.</li>
              <li>Changes to conform and adapt to technical requirements of connecting networks or devices.</li>
            </ul>
            <p>Credit card information is always encrypted during transmission over networks.</p>
            <p>
              You agree not to reproduce, duplicate, copy, sell, resell, or exploit any portion of the Service, use of
              the Service, or access to the Service without express written permission from us.
            </p>
            <p>
              Headings in this agreement are included for convenience only and will not limit or otherwise affect these
              Terms.
            </p>
          </div>
        )}
      </div>

      {/* Section 3 - ACCURACY, COMPLETENESS, AND TIMELINESS OF INFORMATION */}
      <div className="mb-6 border-b pb-4">
        <button onClick={() => toggleSection(3)} className="flex justify-between items-center w-full text-left">
          <h2 className="text-xl font-semibold text-gray-800">
            3 - ACCURACY, COMPLETENESS, AND TIMELINESS OF INFORMATION
          </h2>
          {expandedSections[3] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>

        {expandedSections[3] && (
          <div className="mt-3 text-gray-700 space-y-3">
            <p>
              We are not responsible if the information available on this site is inaccurate, incomplete, or outdated.
              The material on this site is provided for general information only and should not be relied upon as the
              sole basis for making decisions.
            </p>
            <p>
              We reserve the right to modify the contents of this site at any time but have no obligation to update any
              information. You agree that it is your responsibility to monitor changes to our site.
            </p>
          </div>
        )}
      </div>

      {/* Section 4 - MODIFICATIONS TO THE SERVICE AND PRICES */}
      <div className="mb-6 border-b pb-4">
        <button onClick={() => toggleSection(4)} className="flex justify-between items-center w-full text-left">
          <h2 className="text-xl font-semibold text-gray-800">4 - MODIFICATIONS TO THE SERVICE AND PRICES</h2>
          {expandedSections[4] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>

        {expandedSections[4] && (
          <div className="mt-3 text-gray-700 space-y-3">
            <p>Prices for our products are subject to change without notice.</p>
            <p>
              We reserve the right to modify or discontinue the Service (or any part of it) at any time without notice.
            </p>
            <p>
              We shall not be liable for any modification, price change, suspension, or discontinuation of the Service.
            </p>
          </div>
        )}
      </div>

      {/* Section 5 - PRODUCTS OR SERVICES */}
      <div className="mb-6 border-b pb-4">
        <button onClick={() => toggleSection(5)} className="flex justify-between items-center w-full text-left">
          <h2 className="text-xl font-semibold text-gray-800">5 - PRODUCTS OR SERVICES</h2>
          {expandedSections[5] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>

        {expandedSections[5] && (
          <div className="mt-3 text-gray-700 space-y-3">
            <p>
              Certain products or services may be available exclusively online through the website and may have limited
              quantities. These products or services are subject to exchange only according to our Exchange Policy.
            </p>
            <p>
              We strive to display the colors and images of our products accurately but cannot guarantee that your
              screen's display of any color will be accurate.
            </p>
            <p>
              We reserve the right to limit sales of our products or Services to any person, geographic region, or
              jurisdiction on a case-by-case basis. We may also limit the quantities of any products or services
              offered.
            </p>
            <p>
              All product descriptions and pricing are subject to change at any time without notice. We reserve the
              right to discontinue any product at any time.
            </p>
            <p>
              We do not warrant that the quality of products, services, or other materials purchased will meet your
              expectations or that any errors in the Service will be corrected.
            </p>
          </div>
        )}
      </div>

      {/* Section 6 - ACCURACY OF BILLING AND ACCOUNT INFORMATION */}
      <div className="mb-6 border-b pb-4">
        <button onClick={() => toggleSection(6)} className="flex justify-between items-center w-full text-left">
          <h2 className="text-xl font-semibold text-gray-800">6 - ACCURACY OF BILLING AND ACCOUNT INFORMATION</h2>
          {expandedSections[6] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>

        {expandedSections[6] && (
          <div className="mt-3 text-gray-700 space-y-3">
            <p>
              We reserve the right to refuse any order placed with us. We may limit or cancel quantities purchased per
              person, per household, or per order. This includes orders placed using the same customer account, credit
              card, or billing/shipping address.
            </p>
            <p>
              You agree to provide current, complete, and accurate purchase and account information for all purchases.
            </p>
          </div>
        )}
      </div>

      {/* Section 7 - SHIPPING POLICY */}
      <div className="mb-6 border-b pb-4">
        <button onClick={() => toggleSection(7)} className="flex justify-between items-center w-full text-left">
          <h2 className="text-xl font-semibold text-gray-800">7 - SHIPPING POLICY</h2>
          {expandedSections[7] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>

        {expandedSections[7] && (
          <div className="mt-3 text-gray-700 space-y-3">
            <p>All our products will be shipped within 3-7 business days.</p>
            <p>We will not ship and deliver products on weekends and public holidays.</p>
          </div>
        )}
      </div>

      {/* Section 8 - EXCHANGE POLICY */}
      <div className="mb-6 border-b pb-4">
        <button onClick={() => toggleSection(8)} className="flex justify-between items-center w-full text-left">
          <h2 className="text-xl font-semibold text-gray-800">8 - EXCHANGE POLICY</h2>
          {expandedSections[8] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>

        {expandedSections[8] && (
          <div className="mt-3 text-gray-700 space-y-3">
            <p>
              Replacements are accepted for unused products only in case of defects, damages during delivery, or missing
              or wrong products delivered. Moreover, exchange requests can be raised within 7 days of delivery.
            </p>
            <p>
              To ensure a smooth exchange process, customers are advised to record a video while unboxing the product as
              proof of any damage or discrepancy.
            </p>
            <p>
              The products have to be sent to the registered address: 802, Anita Enclave, Jai Singh Highway, Bani Park,
              Jaipur, Rajasthan 302016.
            </p>
          </div>
        )}
      </div>

      {/* Section 9 - REFUND & CANCELLATION POLICY */}
      <div className="mb-6 border-b pb-4">
        <button onClick={() => toggleSection(9)} className="flex justify-between items-center w-full text-left">
          <h2 className="text-xl font-semibold text-gray-800">9 - REFUND & CANCELLATION POLICY</h2>
          {expandedSections[9] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>

        {expandedSections[9] && (
          <div className="mt-3 text-gray-700 space-y-3">
            <p>
              Ideal reserves the right to refuse or cancel any order. Ideal, at its sole discretion, may cancel any
              order(s):
            </p>
            <ol className="list-roman pl-6 space-y-1">
              <li>If it suspects a fraudulent transaction, or</li>
              <li>
                If it suspects a customer has undertaken a transaction that is not in accordance with the Terms of Use
                or
              </li>
              <li>
                For any reason outside the control of the Ideal, including causes for delivery-related logistical
                difficulties.
              </li>
            </ol>
            <p className="mt-2">Refund/cancellation policies are applicable in the following conditions:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                In case, the buyer cancels the order online before the product has been shipped, the entire order amount
                will be refunded.
              </li>
              <li>
                In case, the item ordered has been shipped but has not yet been delivered to the buyer, the order can
                still be canceled online. The total order amount after the deduction of shipment and handling charges
                will be refunded. The refund will be processed once NDR receives the originally ordered item back intact
                from the courier.
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* Sections 10-20 would follow the same pattern */}
      {/* For brevity, I'll include just a few more key sections */}

      {/* Section 10 - USER COMMENTS AND FEEDBACK */}
      <div className="mb-6 border-b pb-4">
        <button onClick={() => toggleSection(10)} className="flex justify-between items-center w-full text-left">
          <h2 className="text-xl font-semibold text-gray-800">10 - USER COMMENTS AND FEEDBACK</h2>
          {expandedSections[10] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>

        {expandedSections[10] && (
          <div className="mt-3 text-gray-700 space-y-3">
            <p>
              If you send creative ideas, suggestions, proposals, or other materials (collectively, 'comments'), you
              agree that we may, at any time, edit, copy, publish, distribute, and use them without restriction.
            </p>
            <p>
              We are under no obligation to maintain comments in confidence, pay compensation for them, or respond to
              them.
            </p>
            <p>
              You agree that your comments will not violate any third-party rights, contain unlawful, abusive, or
              obscene material, or contain any malware.
            </p>
          </div>
        )}
      </div>
      {/* 11 - PERSONAL INFORMATION */}
<div className="mb-6 border-b pb-4">
  <button onClick={() => toggleSection(11)} className="flex justify-between items-center w-full text-left">
    <h2 className="text-xl font-semibold text-gray-800">11 - PERSONAL INFORMATION</h2>
    {expandedSections[11] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
  </button>
  {expandedSections[11] && (
    <div className="mt-3 text-gray-700">
      <p>Your submission of personal information is governed by our Privacy Policy.</p>
    </div>
  )}
</div>

{/* 12 - ERRORS, INACCURACIES, AND OMISSIONS */}
<div className="mb-6 border-b pb-4">
  <button onClick={() => toggleSection(12)} className="flex justify-between items-center w-full text-left">
    <h2 className="text-xl font-semibold text-gray-800">12 - ERRORS, INACCURACIES, AND OMISSIONS</h2>
    {expandedSections[12] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
  </button>
  {expandedSections[12] && (
    <div className="mt-3 text-gray-700 space-y-3">
      <p>
        Occasionally, our site may contain errors related to product descriptions, pricing, promotions, or availability. We reserve the right to correct such errors and update information or cancel orders if necessary.
      </p>
      <p>We undertake no obligation to update, amend, or clarify information, except as required by law.</p>
    </div>
  )}
</div>

{/* 13 - PROHIBITED USES */}
<div className="mb-6 border-b pb-4">
  <button onClick={() => toggleSection(13)} className="flex justify-between items-center w-full text-left">
    <h2 className="text-xl font-semibold text-gray-800">13 - PROHIBITED USES</h2>
    {expandedSections[13] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
  </button>
  {expandedSections[13] && (
    <div className="mt-3 text-gray-700 space-y-3">
      <p>You are prohibited from using our site for:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>Any unlawful purpose.</li>
        <li>Harassment, discrimination, or abuse.</li>
        <li>Spreading false information or malware.</li>
        <li>Collecting or tracking others' personal information.</li>
      </ul>
      <p>We reserve the right to terminate your use of the Service for violating any prohibited uses.</p>
    </div>
  )}
</div>

{/* 14 - DISCLAIMER OF WARRANTIES; LIMITATION OF LIABILITY */}
<div className="mb-6 border-b pb-4">
  <button onClick={() => toggleSection(14)} className="flex justify-between items-center w-full text-left">
    <h2 className="text-xl font-semibold text-gray-800">14 - DISCLAIMER OF WARRANTIES; LIMITATION OF LIABILITY</h2>
    {expandedSections[14] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
  </button>
  {expandedSections[14] && (
    <div className="mt-3 text-gray-700">
      <p>We do not guarantee that our service will be uninterrupted, secure, or error-free.</p>
      <p>You agree that your use of the service is at your sole risk.</p>
      <p>In no case shall Ideal Coffee Machines or its affiliates be liable for any damages resulting from your use of our services or products.</p>
    </div>
  )}
</div>

{/* 15 - INDEMNIFICATION */}
<div className="mb-6 border-b pb-4">
  <button onClick={() => toggleSection(15)} className="flex justify-between items-center w-full text-left">
    <h2 className="text-xl font-semibold text-gray-800">15 - INDEMNIFICATION</h2>
    {expandedSections[15] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
  </button>
  {expandedSections[15] && (
    <div className="mt-3 text-gray-700">
      <p>You agree to indemnify and hold Ideal Coffee Machines harmless from any claims arising from your breach of these Terms.</p>
    </div>
  )}
</div>

{/* 16 - SEVERABILITY */}
<div className="mb-6 border-b pb-4">
  <button onClick={() => toggleSection(16)} className="flex justify-between items-center w-full text-left">
    <h2 className="text-xl font-semibold text-gray-800">16 - SEVERABILITY</h2>
    {expandedSections[16] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
  </button>
  {expandedSections[16] && (
    <div className="mt-3 text-gray-700">
      <p>If any provision of these Terms is found to be unlawful or unenforceable, the remaining provisions shall remain valid and enforceable.</p>
    </div>
  )}
</div>

{/* 17 - TERMINATION */}
<div className="mb-6 border-b pb-4">
  <button onClick={() => toggleSection(17)} className="flex justify-between items-center w-full text-left">
    <h2 className="text-xl font-semibold text-gray-800">17 - TERMINATION</h2>
    {expandedSections[17] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
  </button>
  {expandedSections[17] && (
    <div className="mt-3 text-gray-700">
      <p>These Terms are effective unless terminated by either you or us. We may terminate this agreement at any time if you fail to comply with these Terms.</p>
    </div>
  )}
</div>

{/* 18 - GOVERNING LAW */}
<div className="mb-6 border-b pb-4">
  <button onClick={() => toggleSection(18)} className="flex justify-between items-center w-full text-left">
    <h2 className="text-xl font-semibold text-gray-800">18 - GOVERNING LAW</h2>
    {expandedSections[18] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
  </button>
  {expandedSections[18] && (
    <div className="mt-3 text-gray-700">
      <p>These Terms shall be governed by and construed in accordance with the laws of India.</p>
    </div>
  )}
</div>

{/* 19 - CHANGES TO TERMS OF SERVICE */}
<div className="mb-6 border-b pb-4">
  <button onClick={() => toggleSection(19)} className="flex justify-between items-center w-full text-left">
    <h2 className="text-xl font-semibold text-gray-800">19 - CHANGES TO TERMS OF SERVICE</h2>
    {expandedSections[19] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
  </button>
  {expandedSections[19] && (
    <div className="mt-3 text-gray-700">
      <p>We reserve the right to update these Terms at any time. Continued use of our website constitutes acceptance of these changes.</p>
    </div>
  )}
</div>



      {/* Section 20 - CONTACT INFORMATION */}
      <div className="mb-6">
        <button onClick={() => toggleSection(20)} className="flex justify-between items-center w-full text-left">
          <h2 className="text-xl font-semibold text-gray-800">20 - CONTACT INFORMATION</h2>
          {expandedSections[20] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>

        {expandedSections[20] && (
          <div className="mt-3 text-gray-700">
            <p>
              Questions about these Terms of Service should be sent to{" "}
              <a href="mailto:hello@idealcoffeemachines.com" className="text-blue-600 hover:underline">
                hello@idealcoffeemachines.com
              </a>
              .
            </p>
          </div>
        )}
      </div>

      {/* Fun Fact Section */}
      <div className="mt-12 p-6 bg-amber-50 rounded-lg text-center">
        <h3 className="text-lg font-semibold mb-2">Fun Fact:</h3>
        <p className="text-amber-800 mb-4">Coffee is the second most traded commodity on Earth, after crude oil.</p>
        <Coffee className="mx-auto text-amber-700" size={32} />
      </div>
    </div>
  )
}

