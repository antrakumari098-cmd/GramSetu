import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  Wallet, 
  Building, 
  IndianRupee, 
  MapPin, 
  Clock, 
  AlertTriangle, 
  FileCheck, 
  Camera, 
  Database, 
  Blocks, 
  CheckCircle, 
  Users, 
  ArrowRight, 
  HelpCircle, 
  ChevronDown, 
  PlusCircle, 
  RefreshCw 
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Landing() {
  const { projects, complaints, changeRole } = useApp();
  const navigate = useNavigate();
  const [activeFaq, setActiveFaq] = useState(null);

  // Blockchain Mining Simulator state
  const [simTxTitle, setSimTxTitle] = useState("");
  const [simTxDept, setSimTxDept] = useState("Drinking Water");
  const [simTxAmount, setSimTxAmount] = useState("500000");
  const [isMining, setIsMining] = useState(false);
  const [minedBlocks, setMinedBlocks] = useState([
    {
      index: 108509,
      tx: "Initial Allocation: Swachh Bharat Gramin - ₹12,00,000",
      hash: "0x89ab12...cde45",
      prevHash: "0x000000...00000",
      timestamp: "2026-07-04 10:15 AM"
    },
    {
      index: 108510,
      tx: "Geo-Tag Approval: Rampur Link Road Bituminous Layer",
      hash: "0x2e8b28...cde32",
      prevHash: "0x89ab12...cde45",
      timestamp: "2026-07-04 11:45 AM"
    }
  ]);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleSimulateMine = (e) => {
    e.preventDefault();
    if (!simTxTitle) return;
    setIsMining(true);
    
    setTimeout(() => {
      const prevBlock = minedBlocks[minedBlocks.length - 1];
      const newIndex = prevBlock.index + 1;
      const randomHash = '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');
      const shortHash = randomHash.substring(0, 8) + '...' + randomHash.substring(58);
      const shortPrev = prevBlock.hash;

      setMinedBlocks((prev) => [
        ...prev,
        {
          index: newIndex,
          tx: `${simTxDept} - Release request: ₹${Number(simTxAmount).toLocaleString()} - "${simTxTitle}"`,
          hash: shortHash,
          prevHash: shortPrev.substring(0, 10) + '...',
          timestamp: new Date().toLocaleString()
        }
      ]);
      setSimTxTitle("");
      setIsMining(false);
    }, 1500);
  };

  const handleExplore = (role) => {
    changeRole(role);
    navigate(`/dashboard/${role}`);
  };

  // Aggregated Stats
  const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0);
  const totalReleased = projects.reduce((sum, p) => sum + p.fundReleased, 0);
  const totalUsed = projects.reduce((sum, p) => sum + p.fundUsed, 0);
  const auditedCount = projects.filter(p => p.status === 'Audited').length;

  return (
    <div className="w-full bg-govBackground flex flex-col">
      
      {/* 1. HERO SECTION */}
      <section className="bg-gradient-to-b from-[#E5EDF6] to-govBackground pt-12 pb-20 border-b border-govBorder">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <span className="inline-flex items-center space-x-2 bg-govPrimary/10 border border-govPrimary/20 text-govPrimary text-xs font-bold px-3 py-1 rounded-full w-fit">
              <Blocks className="w-4 h-4 text-govAccent" />
              <span>Decentralized e-Governance Infrastructure</span>
            </span>

            <h1 className="text-3xl md:text-5xl font-black text-govPrimary leading-tight">
              Panchayat Fund Governance <br />
              <span className="text-govAccent">Powered by Blockchain</span>
            </h1>

            <p className="text-govTextSecondary text-sm md:text-base leading-relaxed">
              GramSetu brings radical transparency, accountability, and public trust to rural development programs. 
              By leveraging decentralized ledger technology and GPS geo-tagged progress authentication, citizens can 
              transparently track every single rupee allocated, released, and spent in their villages.
            </p>

            {/* Call to Actions */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={() => handleExplore('citizen')}
                className="bg-govPrimary hover:bg-govSecondary text-white font-bold text-sm px-6 py-3 rounded-md transition shadow-md flex items-center space-x-2 focus:outline-none"
              >
                <span>Explore Citizen Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button 
                onClick={() => handleExplore('panchayat')}
                className="bg-white hover:bg-gray-50 text-govPrimary border border-govPrimary font-bold text-sm px-6 py-3 rounded-md transition flex items-center space-x-2 focus:outline-none"
              >
                <span>Officer Access Portal</span>
              </button>
            </div>

            {/* Quick Government trust notes */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-govBorder/60 text-xs">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-govSuccess" />
                <span className="font-semibold text-govTextPrimary">NIC Standards compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <Database className="w-5 h-5 text-govSuccess" />
                <span className="font-semibold text-govTextPrimary">Immutably Ledged</span>
              </div>
              <div className="flex items-center space-x-2">
                <Camera className="w-5 h-5 text-govSuccess" />
                <span className="font-semibold text-govTextPrimary">Geo-tagged Audit logs</span>
              </div>
            </div>
          </div>

          {/* Hero Illustration / Dashboard Preview Graphic */}
          <div className="lg:col-span-5 bg-white border border-govBorder rounded-xl shadow-xl overflow-hidden p-5 flex flex-col space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-red-400"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                <span className="w-3 h-3 rounded-full bg-green-400"></span>
              </div>
              <span className="text-[10px] font-mono text-govTextSecondary bg-gray-150 px-2 py-0.5 rounded">blockchain-node-active</span>
            </div>
            
            {/* Mock Dashboard visual components */}
            <div className="bg-govBackground p-4 rounded-lg border border-govBorder flex flex-col space-y-3">
              <span className="text-xs font-bold text-govPrimary">Jal Jeevan Overhead Tank #GS-01</span>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-govSuccess h-2 rounded-full" style={{ width: '80%' }}></div>
              </div>
              <div className="flex justify-between text-[10px] font-semibold text-govTextSecondary">
                <span>Sanctioned: ₹18.5 L</span>
                <span className="text-govSuccess">Released: 80%</span>
              </div>
              <div className="border border-emerald-200 bg-emerald-50 rounded p-2 flex items-center justify-between text-[10px] text-emerald-800 font-bold">
                <div className="flex items-center space-x-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Ledger Integrity Verified</span>
                </div>
                <code className="text-emerald-700 bg-emerald-100 px-1 rounded font-mono text-[9px]">0x8f2a4c...d08e</code>
              </div>
            </div>

            {/* Small live action ledger block */}
            <div className="border border-govBorder rounded-lg p-3 space-y-2 text-xs">
              <span className="font-bold text-govPrimary flex items-center">
                <Blocks className="w-4 h-4 text-govAccent mr-1.5" />
                Network Consensus Status
              </span>
              <div className="grid grid-cols-2 gap-2 text-[10px] text-govTextSecondary">
                <div className="bg-gray-50 p-1.5 rounded border border-gray-100">
                  <span className="block font-bold">Active Validators</span>
                  <span className="text-govPrimary font-bold">5 Subnodes</span>
                </div>
                <div className="bg-gray-50 p-1.5 rounded border border-gray-100">
                  <span className="block font-bold">Consensus Rule</span>
                  <span className="text-govPrimary font-bold">Proof of Authority</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. REAL-TIME PLATFORM STATISTICS */}
      <section className="bg-white border-b border-govBorder py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-center text-xs font-bold text-govSecondary uppercase tracking-widest mb-1">REAL-TIME PLATFORM METRICS</h2>
          <p className="text-center text-xl md:text-2xl font-black text-govPrimary mb-8">Panchayat Ledger Aggregated Database</p>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-govBackground p-5 rounded-lg border border-govBorder text-center shadow-sm">
              <span className="text-2xl md:text-3xl font-black text-govPrimary block">{projects.length}</span>
              <span className="text-xs font-bold text-govTextSecondary uppercase tracking-wider block mt-1">Total Active Schemes</span>
            </div>
            <div className="bg-govBackground p-5 rounded-lg border border-govBorder text-center shadow-sm">
              <span className="text-2xl md:text-3xl font-black text-govPrimary block">₹{(totalBudget / 100000).toFixed(1)} Lakhs</span>
              <span className="text-xs font-bold text-govTextSecondary uppercase tracking-wider block mt-1">Total Funds Sanctioned</span>
            </div>
            <div className="bg-govBackground p-5 rounded-lg border border-govBorder text-center shadow-sm">
              <span className="text-2xl md:text-3xl font-black text-[#2E7D32] block">₹{(totalUsed / 100000).toFixed(1)} Lakhs</span>
              <span className="text-xs font-bold text-govTextSecondary uppercase tracking-wider block mt-1">Funds Utilized (Audit Clean)</span>
            </div>
            <div className="bg-govBackground p-5 rounded-lg border border-govBorder text-center shadow-sm">
              <span className="text-2xl md:text-3xl font-black text-govAccent block">{complaints.length}</span>
              <span className="text-xs font-bold text-govTextSecondary uppercase tracking-wider block mt-1">Grievances Audited</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. KEY FEATURES GRID */}
      <section className="py-16 bg-govBackground border-b border-govBorder">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-center text-xs font-bold text-govSecondary uppercase tracking-widest mb-1">CORE GOVERNANCE ARCS</h2>
          <p className="text-center text-2xl md:text-3xl font-black text-govPrimary mb-12">GramSetu Core Architecture Features</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-lg border border-govBorder hover:shadow-lg transition-all card-lift flex flex-col space-y-4">
              <div className="w-10 h-10 bg-govPrimary/10 rounded-md flex items-center justify-center">
                <Database className="w-5 h-5 text-govPrimary" />
              </div>
              <h3 className="text-base font-bold text-govPrimary">Tamper-Proof Ledger</h3>
              <p className="text-xs text-govTextSecondary leading-relaxed">
                All administrative approvals, budget allocations, and payments are logged on the blockchain registry. Historical entries cannot be modified or deleted.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-lg border border-govBorder hover:shadow-lg transition-all card-lift flex flex-col space-y-4">
              <div className="w-10 h-10 bg-govPrimary/10 rounded-md flex items-center justify-center">
                <Camera className="w-5 h-5 text-govPrimary" />
              </div>
              <h3 className="text-base font-bold text-govPrimary">Geo-Tagged Images</h3>
              <p className="text-xs text-govTextSecondary leading-relaxed">
                Every development phase requires Panchayat officers to upload photographic proof embedded with real-time GPS metadata to confirm structural completion.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-lg border border-govBorder hover:shadow-lg transition-all card-lift flex flex-col space-y-4">
              <div className="w-10 h-10 bg-govPrimary/10 rounded-md flex items-center justify-center">
                <Users className="w-5 h-5 text-govPrimary" />
              </div>
              <h3 className="text-base font-bold text-govPrimary">Citizen Direct Grievance</h3>
              <p className="text-xs text-govTextSecondary leading-relaxed">
                Public complaint portal enables citizens to flag structural defects or budget mismatches directly, forwarding notifications to District auditors immediately.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-lg border border-govBorder hover:shadow-lg transition-all card-lift flex flex-col space-y-4">
              <div className="w-10 h-10 bg-govPrimary/10 rounded-md flex items-center justify-center">
                <FileCheck className="w-5 h-5 text-govPrimary" />
              </div>
              <h3 className="text-base font-bold text-govPrimary">Multilevel Audit Logs</h3>
              <p className="text-xs text-govTextSecondary leading-relaxed">
                Tracks state changes from approvals up to final government audits. Discrepancies generate system alerts, keeping officers accountable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BLOCKCHAIN SIMULATOR (DASHBOARD DEMO HIGHLIGHT) */}
      <section className="py-16 bg-white border-b border-govBorder">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Description */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <h2 className="text-xs font-bold text-govSecondary uppercase tracking-widest">INTERACTIVE WEB3 SIMULATOR</h2>
            <h3 className="text-2xl md:text-3xl font-black text-govPrimary">See Blockchain in Action</h3>
            <p className="text-xs text-govTextSecondary leading-relaxed">
              When an officer uploads progress or releases funds, the details are hashed and bundled into a block. The block is then validated by consensus nodes and mined onto the ledger permanently.
            </p>
            <p className="text-xs text-govTextSecondary leading-relaxed">
              Try simulating a block entry on the right. See how the block index increments and links back to the cryptographic hash of the preceding block!
            </p>
          </div>

          {/* Simulator Console */}
          <div className="lg:col-span-7 bg-govBackground rounded-xl p-6 border border-govBorder shadow-inner flex flex-col space-y-5">
            <form onSubmit={handleSimulateMine} className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-4">
                <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Department</label>
                <select 
                  value={simTxDept} 
                  onChange={(e) => setSimTxDept(e.target.value)}
                  className="w-full bg-white border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                >
                  <option value="Drinking Water">Drinking Water</option>
                  <option value="Rural Development">Rural Development</option>
                  <option value="Education">Education</option>
                  <option value="Primary Health">Primary Health</option>
                </select>
              </div>
              <div className="md:col-span-3">
                <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Fund release (₹)</label>
                <input 
                  type="number"
                  value={simTxAmount}
                  onChange={(e) => setSimTxAmount(e.target.value)}
                  className="w-full bg-white border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none" 
                />
              </div>
              <div className="md:col-span-5">
                <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Transaction Description</label>
                <div className="flex space-x-2">
                  <input 
                    type="text"
                    placeholder="e.g. Cleared foundation concrete work"
                    value={simTxTitle}
                    onChange={(e) => setSimTxTitle(e.target.value)}
                    className="flex-1 bg-white border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none" 
                  />
                  <button 
                    type="submit" 
                    disabled={isMining || !simTxTitle}
                    className="bg-govPrimary text-white rounded p-2 hover:bg-govSecondary transition disabled:bg-gray-400 focus:outline-none shrink-0"
                  >
                    {isMining ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <PlusCircle className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </form>

            {/* Mined Blocks Chain render */}
            <div className="space-y-3">
              <span className="text-[10px] font-bold text-govTextSecondary uppercase block tracking-wider">LIVE MOCKED CHAIN TRANSCRIPTS</span>
              
              <div className="flex flex-col space-y-3 max-h-60 overflow-y-auto pr-1">
                {minedBlocks.map((b) => (
                  <div key={b.index} className="bg-white border border-govBorder rounded-lg p-3 shadow-sm relative">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-bold text-govPrimary flex items-center">
                        <Blocks className="w-3.5 h-3.5 text-govAccent mr-1.5" />
                        BLOCK #{b.index}
                      </span>
                      <span className="text-[9px] text-govTextSecondary font-medium">{b.timestamp}</span>
                    </div>
                    <p className="text-[11px] text-govTextPrimary font-semibold mb-2 bg-gray-55 p-1 rounded font-mono break-all">{b.tx}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 border-t border-gray-100 pt-2 text-[9px] font-mono text-govTextSecondary">
                      <div>
                        <span className="block font-bold">PREVIOUS HASH:</span>
                        <span className="text-gray-500">{b.prevHash}</span>
                      </div>
                      <div>
                        <span className="block font-bold">BLOCK HASH:</span>
                        <span className="text-emerald-700 font-bold">{b.hash}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WORKFLOW LIFECYCLE (HOW IT WORKS) */}
      <section className="py-16 bg-govBackground border-b border-govBorder">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-center text-xs font-bold text-govSecondary uppercase tracking-widest mb-1">COMPLIANCE PROTOCOL</h2>
          <p className="text-center text-2xl md:text-3xl font-black text-govPrimary mb-12">How GramSetu Secures Panchayat Funds</p>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
            {/* Step 1 */}
            <div className="bg-white p-5 rounded-lg border border-govBorder text-center flex flex-col items-center space-y-3 shadow-sm">
              <span className="w-8 h-8 rounded-full bg-govPrimary/10 text-govPrimary font-bold text-sm flex items-center justify-center">1</span>
              <span className="text-sm font-bold text-govPrimary">Proposal Approved</span>
              <p className="text-[11px] text-govTextSecondary">Project details & budget verified, registered on first block.</p>
            </div>
            {/* Step 2 */}
            <div className="bg-white p-5 rounded-lg border border-govBorder text-center flex flex-col items-center space-y-3 shadow-sm">
              <span className="w-8 h-8 rounded-full bg-govPrimary/10 text-govPrimary font-bold text-sm flex items-center justify-center">2</span>
              <span className="text-sm font-bold text-govPrimary">Fund Release Request</span>
              <p className="text-[11px] text-govTextSecondary">Panchayat requests funds, generating verification transaction.</p>
            </div>
            {/* Step 3 */}
            <div className="bg-white p-5 rounded-lg border border-govBorder text-center flex flex-col items-center space-y-3 shadow-sm">
              <span className="w-8 h-8 rounded-full bg-govPrimary/10 text-govPrimary font-bold text-sm flex items-center justify-center">3</span>
              <span className="text-sm font-bold text-govPrimary">District Disbursal</span>
              <p className="text-[11px] text-govTextSecondary">District signs transaction key, releasing funds to local node.</p>
            </div>
            {/* Step 4 */}
            <div className="bg-white p-5 rounded-lg border border-govBorder text-center flex flex-col items-center space-y-3 shadow-sm">
              <span className="w-8 h-8 rounded-full bg-govPrimary/10 text-govPrimary font-bold text-sm flex items-center justify-center">4</span>
              <span className="text-sm font-bold text-govPrimary">Geo-Tag Validation</span>
              <p className="text-[11px] text-govTextSecondary">Panchayat uploads photo with GPS details, verified by auditor.</p>
            </div>
            {/* Step 5 */}
            <div className="bg-white p-5 rounded-lg border border-govBorder text-center flex flex-col items-center space-y-3 shadow-sm">
              <span className="w-8 h-8 rounded-full bg-govPrimary/10 text-govPrimary font-bold text-sm flex items-center justify-center">5</span>
              <span className="text-sm font-bold text-govPrimary">Social Audit</span>
              <p className="text-[11px] text-govTextSecondary">Citizen reviews discrepancy checks, completing audit seal.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section className="py-16 bg-white border-b border-govBorder">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <h2 className="text-center text-xs font-bold text-govSecondary uppercase tracking-widest mb-1">QUESTIONS & MANUAL</h2>
          <p className="text-center text-2xl md:text-3xl font-black text-govPrimary mb-10">Frequently Asked Questions</p>

          <div className="space-y-4">
            {[
              {
                q: "How does blockchain prevent fund corruption in Gram Panchayats?",
                a: "Traditionally, data modifications can happen behind closed servers. GramSetu uses blockchain technology to write details (approvals, funds, completions) into an immutable ledger. Once written, the record is locked and linked to the next event via a cryptographic hash. This ensures history cannot be rewritten or erased by anyone, providing a transparent audit trail."
              },
              {
                q: "What is the purpose of Geo-tagging images in GramSetu?",
                a: "Geo-tagging captures coordinates (latitude and longitude) and real-time timestamps at the physical construction site. This guarantees that Panchayat officers cannot reuse old project pictures or upload images from other locations, ensuring that physical progress matches dashboard claims."
              },
              {
                q: "How can citizens report issues or budget mismatches?",
                a: "Citizens can search their village projects on the dashboard. If they notice that the funds utilized do not match the physical progress, or notice poor construction quality, they can click 'Report Issue' in the citizen dashboard. This automatically alerts the District Auditor for investigation."
              },
              {
                q: "Can this scale to all states and districts in India?",
                a: "Yes, GramSetu aligns with existing eGramSwaraj schemas. By using lightweight, permissioned blockchain nodes (like Hyperledger Fabric), district bureaus can act as validators, ensuring scalability, compliance, and instant sync."
              }
            ].map((faq, index) => (
              <div key={index} className="border border-govBorder rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex justify-between items-center p-4 bg-govBackground font-bold text-xs md:text-sm text-govPrimary text-left focus:outline-none"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-govSecondary transition-transform ${activeFaq === index ? 'rotate-180' : ''}`} />
                </button>
                {activeFaq === index && (
                  <div className="p-4 bg-white border-t border-govBorder text-xs text-govTextSecondary leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT PORTAL FOOTNOTE */}
      <section className="py-16 bg-govBackground">
        <div className="max-w-xl mx-auto px-4 text-center">
          <HelpCircle className="w-12 h-12 text-govPrimary mx-auto mb-4" />
          <h2 className="text-xl md:text-2xl font-black text-govPrimary mb-2">Need Technical Assistance?</h2>
          <p className="text-xs text-govTextSecondary mb-6 leading-relaxed">
            Get in touch with the NIC Web Development Cell for GramSetu node queries, node validation onboarding, or state integration.
          </p>
          <div className="bg-white border border-govBorder rounded-lg p-5 text-xs text-left shadow-sm space-y-3">
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="font-bold text-govTextPrimary">Nodal Email:</span>
              <span className="font-mono">nodal-ledger@gov.in</span>
            </div>
            <div className="flex justify-between">
              <span className="font-bold text-govTextPrimary">Support Line:</span>
              <span className="font-mono">+91-11-23072244</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
