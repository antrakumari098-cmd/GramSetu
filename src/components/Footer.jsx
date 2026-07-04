import React from 'react';
import { HelpCircle, Phone, Mail, Award, ShieldAlert, BookOpen } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-[#1F2937] text-white pt-10 border-t-4 border-govPrimary mt-auto">
      {/* 1. Pre-Footer Government Highlights */}
      <div className="bg-[#111827] py-6 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center p-3 border-r border-gray-800 last:border-0">
            <Award className="w-8 h-8 text-govAccent mb-2" />
            <span className="text-sm font-semibold block">Blockchain Secured</span>
            <span className="text-xs text-gray-400">Consensus verified ledgers</span>
          </div>
          <div className="flex flex-col items-center p-3 border-r border-gray-800 last:border-0">
            <HelpCircle className="w-8 h-8 text-govAccent mb-2" />
            <span className="text-sm font-semibold block">Citizen Audits</span>
            <span className="text-xs text-gray-400">100% public transparency</span>
          </div>
          <div className="flex flex-col items-center p-3 border-r border-gray-800 last:border-0">
            <ShieldAlert className="w-8 h-8 text-govAccent mb-2" />
            <span className="text-sm font-semibold block">Complaint Redressal</span>
            <span className="text-xs text-gray-400">Escalations within 14 days</span>
          </div>
          <div className="flex flex-col items-center p-3">
            <BookOpen className="w-8 h-8 text-govAccent mb-2" />
            <span className="text-sm font-semibold block">NIC Guidelines</span>
            <span className="text-xs text-gray-400">Compliance with e-Gov standards</span>
          </div>
        </div>
      </div>

      {/* 2. Main Footer Link Directories */}
      <div className="max-w-7xl mx-auto px-4 py-8 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
        {/* About Scheme column */}
        <div>
          <h3 className="text-[#F4A300] font-bold border-b border-gray-700 pb-2 mb-4">About GramSetu</h3>
          <p className="text-gray-300 text-xs leading-relaxed mb-4">
            GramSetu is a decentralized, blockchain-powered e-governance transparency registry designed to monitor Panchayat funds distribution, project milestones, and public grievances directly.
          </p>
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-1.5 bg-govAccent rounded-full"></div>
            <span className="text-xs text-gray-400">Powered by Hyperledger nodes</span>
          </div>
        </div>

        {/* Portal links column */}
        <div>
          <h3 className="text-[#F4A300] font-bold border-b border-gray-700 pb-2 mb-4">Official Links</h3>
          <ul className="space-y-2 text-xs text-gray-300">
            <li><a href="https://panchayat.gov.in" target="_blank" rel="noreferrer" className="hover:text-govAccent hover:underline block">Ministry of Panchayati Raj</a></li>
            <li><a href="https://rural.nic.in" target="_blank" rel="noreferrer" className="hover:text-govAccent hover:underline block">Ministry of Rural Development</a></li>
            <li><a href="https://egramswaraj.gov.in" target="_blank" rel="noreferrer" className="hover:text-govAccent hover:underline block">eGramSwaraj Portal</a></li>
            <li><a href="https://india.gov.in" target="_blank" rel="noreferrer" className="hover:text-govAccent hover:underline block">National Portal of India</a></li>
            <li><a href="https://digilocker.gov.in" target="_blank" rel="noreferrer" className="hover:text-govAccent hover:underline block">DigiLocker Services</a></li>
          </ul>
        </div>

        {/* Support contacts */}
        <div>
          <h3 className="text-[#F4A300] font-bold border-b border-gray-700 pb-2 mb-4">Helpdesk & Contact</h3>
          <ul className="space-y-3 text-xs text-gray-300">
            <li className="flex items-start space-x-2">
              <Phone className="w-4 h-4 text-govAccent shrink-0 mt-0.5" />
              <span>Toll Free Grievance Helpline:<br /><strong className="text-white">1800-11-2244 / 1967</strong></span>
            </li>
            <li className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-govAccent shrink-0" />
              <span>support-gramsetu@gov.in</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-govAccent font-bold text-xs">HQ:</span>
              <span>Panchayati Raj Division, Krishi Bhawan, New Delhi</span>
            </li>
          </ul>
        </div>

        {/* Legal Disclaimers */}
        <div>
          <h3 className="text-[#F4A300] font-bold border-b border-gray-700 pb-2 mb-4">Legal Disclaimer</h3>
          <p className="text-gray-400 text-[11px] leading-relaxed">
            This site is designed, developed, and maintained for academic demonstration/hackathon purposes. All blockchain hashes, document IPFS nodes, and transaction approvals are simulated inside local browser states to outline Web3 transparency architectures.
          </p>
          <div className="mt-4 pt-3 border-t border-gray-800 text-[11px] text-gray-400">
            <span>Designed by NIC National Informatics Centre (Mock)</span>
          </div>
        </div>
      </div>

      {/* 3. Footer bottom copyright bar */}
      <div className="bg-[#111827] border-t border-gray-800 py-4 px-4 text-center text-xs text-gray-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
          <span>© 2026 GramSetu Platform, Ministry of Panchayati Raj. All rights reserved.</span>
          <div className="flex space-x-4">
            <a href="#" className="hover:underline">Website Policies</a>
            <span>|</span>
            <a href="#" className="hover:underline">Terms of Use</a>
            <span>|</span>
            <a href="#" className="hover:underline">Sitemap</a>
          </div>
        </div>
      </div>

      {/* 4. Bottom Tricolor Accent Ribbon */}
      <div className="w-full h-1.5 flex">
        <div className="flex-1 bg-[#F4A300]"></div>
        <div className="flex-1 bg-white"></div>
        <div className="flex-1 bg-[#2E7D32]"></div>
      </div>
    </footer>
  );
}
